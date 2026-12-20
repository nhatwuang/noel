// Hiệu ứng tương tác cho toàn trang.
// - Rê chuột: vệt lấp lánh theo con trỏ, tooltip tên bạn khi rê vào ảnh, con trỏ đổi khi rê vào cây/ông già Noel/tàu
// - Chạm vào nền: vòng sáng lan trên mặt đất, tia sáng, biểu tượng bay lên
// - Chạm cây thông: sóng ánh sáng chạy từ gốc lên ngọn, ngôi sao bùng sáng
// - Chạm ông già Noel: nảy lên và "Ho ho ho!"
// - Chạm đoàn tàu: còi tàu và hơi nước
// - Chạm hai lần liên tiếp: bão tuyết nổi gió
// - Mọi nút bấm: gợn sóng + tiếng nhỏ
// - Điện thoại: vuốt để rải lấp lánh, rung nhẹ khi chạm, lắc máy = bão tuyết
// - Máy tính/laptop: Space = bão tuyết, T = thắp cây, H = Ho ho ho

const CFGFX = {
    trail: true,        // vệt lấp lánh theo chuột (chỉ máy tính)
    emojis: ['❄️', '✨', '🎄', '⭐', '💖'],
    maxFloat: 24        // số biểu tượng bay tối đa cùng lúc
};

export function createInteract({ scene, cam, renderer, $, R, burst: burstRaw, sfx, tree, santa, train, star, onStar, mobile }) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = matchMedia('(pointer:coarse)').matches || mobile;
    // điện thoại: giảm số hạt cho mượt
    const burst = (p, n, sp, d) => burstRaw(p, coarse ? Math.max(1, Math.ceil(n * .6)) : n, sp, d);

    /* ---------- CSS ---------- */
    const st = document.createElement('style');
    st.textContent = `
.fxe{position:fixed;pointer-events:none;z-index:60;font-size:22px;animation:fxUp 1.5s ease-out forwards;will-change:transform,opacity}
@keyframes fxUp{0%{opacity:0;transform:translate(-50%,0) scale(.4)}15%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),-95px) scale(1.15)}}
.fxs{position:fixed;pointer-events:none;z-index:61;font:italic 26px Georgia,serif;color:#ffe8a0;text-shadow:0 0 14px rgba(255,190,80,.95);white-space:nowrap;animation:fxSay 1.9s ease-out forwards}
@keyframes fxSay{0%{opacity:0;transform:translate(-50%,0) scale(.6)}15%{opacity:1;transform:translate(-50%,-10px) scale(1.1)}100%{opacity:0;transform:translate(-50%,-70px) scale(1)}}
.fxr{position:fixed;pointer-events:none;z-index:2000;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;border:2px solid rgba(255,225,160,.9);animation:fxRing .6s ease-out forwards}
@keyframes fxRing{to{transform:scale(7);opacity:0}}
#fxtip{position:fixed;z-index:70;pointer-events:none;padding:5px 12px;border-radius:14px;background:rgba(20,28,60,.82);border:1px solid rgba(255,220,150,.55);color:#ffe8a0;font:italic 16px Georgia,serif;opacity:0;transition:opacity .18s;white-space:nowrap;box-shadow:0 0 14px rgba(255,200,90,.3)}
#fxtip.on{opacity:1}`;
    document.head.appendChild(st);

    const tip = document.createElement('div');
    tip.id = 'fxtip';
    document.body.appendChild(tip);

    /* ---------- DOM: biểu tượng bay, chữ, gợn sóng ---------- */
    let floating = 0;
    function floatEmoji(x, y, n = 3) {
        if (reduce) return;
        for (let i = 0; i < n && floating < CFGFX.maxFloat; i++) {
            const s = document.createElement('span');
            s.className = 'fxe';
            s.textContent = CFGFX.emojis[Math.floor(Math.random() * CFGFX.emojis.length)];
            s.style.left = (x + (Math.random() - .5) * 40) + 'px';
            s.style.top = (y + (Math.random() - .5) * 20) + 'px';
            s.style.setProperty('--dx', ((Math.random() - .5) * 70) + 'px');
            s.style.animationDelay = (i * .08) + 's';
            floating++;
            document.body.appendChild(s);
            setTimeout(() => { s.remove(); floating--; }, 1700);
        }
    }
    function say(text, x, y) {
        const s = document.createElement('div');
        s.className = 'fxs';
        s.textContent = text;
        s.style.left = x + 'px';
        s.style.top = (y - 30) + 'px';
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 2000);
    }
    // Gợn sóng cho mọi nút bấm (vẽ ở vị trí con trỏ nên không đụng vào bố cục của nút)
    document.addEventListener('pointerdown', e => {
        if (reduce || !e.target.closest || !e.target.closest('button')) return;
        const r = document.createElement('span');
        r.className = 'fxr';
        r.style.left = e.clientX + 'px';
        r.style.top = e.clientY + 'px';
        document.body.appendChild(r);
        setTimeout(() => r.remove(), 650);
        sfx(520);
    }, true);

    /* ---------- 3D: vòng sáng trên mặt đất ---------- */
    const ringGeo = new THREE.RingGeometry(.85, 1, 48).rotateX(-Math.PI / 2);
    const rings = Array.from({ length: 5 }, () => {
        const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
            color: 0xffd98a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
            depthWrite: false, fog: false, side: THREE.DoubleSide
        }));
        m.visible = false;
        scene.add(m);
        return { m, life: 0 };
    });
    let ri = 0;
    function groundRing(p) {
        const r = rings[ri++ % rings.length];
        r.m.position.set(p.x, .18, p.z);
        r.life = 1;
        r.m.visible = true;
    }

    /* ---------- trạng thái hiệu ứng ---------- */
    let gust = 0, wind = 0, waveT = -1, santaT = -1;
    const rc = new THREE.Raycaster();
    const mv = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const tmp = new THREE.Vector3();
    const setRay = e => { mv.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); rc.setFromCamera(mv, cam); };

    // Điểm trên mặt đất dưới con trỏ, nếu trúng bầu trời thì lấy điểm cách camera 30 đơn vị
    function point(out) {
        const p = rc.ray.intersectPlane(plane, out);
        if (p && p.distanceTo(cam.position) < 70) return { p: out, ground: true };
        rc.ray.at(30, out);
        return { p: out, ground: false };
    }

    /* ---------- các hiệu ứng riêng (dùng chung cho chuột, cảm ứng, bàn phím, lắc máy) ---------- */
    function blizzard(x, y) {
        gust = 1;
        wind = (Math.random() < .5 ? -1 : 1) * (.6 + Math.random() * .4);
        say('❄ Bão tuyết!', x, y);
        sfx(392);
    }
    function santaFx(x, y) {
        santaT = 0;
        say('Ho ho ho! 🎅', x, y);
        floatEmoji(x, y, 3);
        tmp.setFromMatrixPosition(santa.matrixWorld);
        burst(tmp.clone(), 24, 3, 1.3);
        sfx(659);
    }
    function trainFx(x, y) {
        tmp.setFromMatrixPosition(train[0].matrixWorld);
        tmp.y += 2;
        burst(tmp.clone(), 22, 1.6, 1.6);
        say('Tu tu! 🚂', x, y);
        sfx(330);
        setTimeout(() => sfx(415), 170);
    }
    function treeFx(x, y) {
        waveT = 0;
        if (onStar) onStar();
        tmp.set(0, 10.5, 0);
        burst(tmp.clone(), 30, 3.2, 1.5);
        say(['Lung linh quá ✨', 'Cây đang thắp sáng!', 'Giáng Sinh vui vẻ 🎄'][Math.floor(Math.random() * 3)], x, y);
        [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => sfx(f), i * 110));
    }

    /* ---------- chạm / bấm ---------- */
    let lastTap = 0, lastX = 0, lastY = 0;
    function tap(e) {
        setRay(e);
        const x = e.clientX, y = e.clientY;
        const now = performance.now();
        if (e.pointerType !== 'mouse' && navigator.vibrate) navigator.vibrate(12);   // rung nhẹ trên Android

        // chạm hai lần liên tiếp => bão tuyết
        if (now - lastTap < 330 && Math.hypot(x - lastX, y - lastY) < 40) {
            blizzard(x, y);
            lastTap = 0;
            return;
        }
        lastTap = now; lastX = x; lastY = y;

        if (rc.intersectObject(santa, true).length) return santaFx(x, y);
        if (rc.intersectObjects(train, true).length) return trainFx(x, y);
        if (rc.intersectObject(tree, true).length) return treeFx(x, y);

        // nền / bầu trời
        const { p, ground } = point(new THREE.Vector3());
        if (ground) groundRing(p);
        burst(p.clone().setY(ground ? .6 : p.y), 14, 2, 1.1);
        floatEmoji(x, y, 3);
        sfx(700 + Math.random() * 300);
    }

    /* ---------- điện thoại: vuốt tay để rải lấp lánh ---------- */
    let lastTouch = 0;
    renderer.domElement.addEventListener('pointermove', e => {
        if (e.pointerType === 'mouse' || reduce || !CFGFX.trail) return;
        const now = performance.now();
        if (now - lastTouch < 70) return;
        lastTouch = now;
        setRay(e);
        const { p, ground } = point(new THREE.Vector3());
        if (ground) p.y = .5 + Math.random() * .6;
        burst(p, 1, .5, .7);
    });

    /* ---------- điện thoại: lắc máy => bão tuyết ---------- */
    let shakeOn = false, lastShake = 0;
    const onMotion = ev => {
        const a = ev.accelerationIncludingGravity;
        if (!a) return;
        const m = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0);
        const now = performance.now();
        if (m > 38 && now - lastShake > 1500) { lastShake = now; blizzard(innerWidth / 2, innerHeight * .4); }
    };
    function enableShake() {
        if (shakeOn || !('DeviceMotionEvent' in window)) return;
        const on = () => { shakeOn = true; addEventListener('devicemotion', onMotion); };
        if (typeof DeviceMotionEvent.requestPermission === 'function') {   // iOS cần người dùng cho phép
            DeviceMotionEvent.requestPermission().then(r => { if (r === 'granted') on(); }).catch(() => {});
        } else on();
    }
    if (coarse) document.addEventListener('click', enableShake, { once: true });

    /* ---------- máy tính / laptop: phím tắt ---------- */
    addEventListener('keydown', e => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return;
        if (document.querySelector('.modal.on')) return;
        const cx = innerWidth / 2, cy = innerHeight * .4;
        if (e.code === 'Space') { e.preventDefault(); blizzard(cx, cy); }            // Space: bão tuyết
        else if (e.key === 't' || e.key === 'T') treeFx(cx, cy);                      // T: thắp sáng cây
        else if (e.key === 'h' || e.key === 'H') santaFx(cx, cy);                     // H: Ho ho ho
    });

    /* ---------- rê chuột ---------- */
    let lastTrail = 0, lastPick = 0;
    function move(e, h) {
        // tooltip tên bạn khi rê vào ảnh
        if (h && h.photo) {
            const m = h.photo.userData.cfg.member;
            if (m) {
                tip.textContent = m.name;
                tip.classList.add('on');
                tip.style.left = Math.max(8, Math.min(e.clientX + 16, innerWidth - tip.offsetWidth - 8)) + 'px';
                tip.style.top = Math.max(8, Math.min(e.clientY + 18, innerHeight - tip.offsetHeight - 8)) + 'px';
            }
            return;
        }
        tip.classList.remove('on');
        if (h || e.pointerType !== 'mouse') return;

        const now = performance.now();
        // đổi con trỏ khi rê vào cây / ông già Noel / tàu (giới hạn tần suất cho nhẹ máy)
        if (now - lastPick > 90) {
            lastPick = now;
            setRay(e);
            const on = rc.intersectObject(santa, true).length || rc.intersectObjects(train, true).length || rc.intersectObject(tree, true).length;
            if (on) renderer.domElement.style.cursor = 'pointer';
        }
        // vệt lấp lánh theo con trỏ
        if (CFGFX.trail && !reduce && now - lastTrail > 45) {
            lastTrail = now;
            setRay(e);
            const { p, ground } = point(new THREE.Vector3());
            if (ground) p.y = .5 + Math.random() * .6;
            burst(p, 1, .5, .7);
        }
    }

    /* ---------- cập nhật mỗi khung hình ---------- */
    function update(dt) {
        rings.forEach(r => {
            if (r.life <= 0) return;
            r.life -= dt / 1.1;
            if (r.life <= 0) { r.m.visible = false; return; }
            const k = 1 - r.life;
            r.m.scale.setScalar(1 + k * 8);
            r.m.material.opacity = .8 * r.life * r.life;
        });
        if (waveT >= 0) { waveT += dt; if (waveT > 2.2) waveT = -1; }
        if (santaT >= 0) { santaT += dt; if (santaT > 1.6) santaT = -1; }
        gust *= Math.exp(-dt * .7);
        if (gust < .01) gust = 0;
    }

    return {
        tap, move, update,
        // sóng sáng chạy từ gốc lên ngọn cây: trả về hệ số phóng to đèn ở độ cao y
        wave(y) {
            if (waveT < 0) return 0;
            const d = y - waveT * 14;
            return 1.8 * Math.exp(-d * d * .5) * Math.max(0, 1 - waveT / 2.2);
        },
        get gust() { return gust; },
        get wind() { return wind * gust; },
        get santaHop() { return santaT < 0 ? 0 : Math.abs(Math.sin(santaT * 7)) * Math.exp(-santaT * 2.2) * 2.6; }
    };
}