// effects.js - các hiệu ứng thêm cho Xứ Sở Giáng Sinh
//  1. Sao băng điều ước (chạm vào để nhận lời chúc)
//  2. Cực quang ở chân trời (nút 🌌 hoặc phím A để bật/tắt)
//  3. Đèn cây nhiều chế độ (nút 💡 hoặc phím L)
//  4. Dấu chân trên tuyết (chạm xuống mặt đất)
//  6. Ném cầu tuyết (nút ☃ hoặc phím B)
//  7. Người tuyết sống (chạm vào người tuyết)
//  8. Viết chữ bằng ánh sáng (nút ✍ hoặc phím W)
//  9. Pháo giấy khi mở hộp quà
// 12. Chuông đèn đường leng keng (chạm vào chuông)
// 14. Cánh hoa / trái tim rơi sau thiệp của Khánh Nhi
// 15. Ghép ảnh xong: ảnh bay lên thành ngôi sao trên ngọn cây

/* ===== CONFIG ===== */
const FXC = {
    aurora: true,               // cực quang bật sẵn
    starFirstDelay: 10,         // giây sau khi vào web thì có sao băng đầu tiên
    starGapMin: 16,             // khoảng cách giữa các sao băng (giây)
    starGapRand: 14,
    wishes: [
        'Điều ước của bạn sẽ thành sự thật ✨',
        'Năm mới sẽ mang đến thật nhiều bình yên và niềm vui 🌟',
        'Mọi lo lắng hãy để sao băng mang đi hết 💫',
        'Một tin vui bất ngờ đang trên đường đến với bạn 🎁',
        'Luôn có người nghĩ về bạn, hôm nay và cả ngày mai 💖',
        'Điều bạn đang chờ đợi sẽ đến đúng lúc ❄️',
        'Bạn xứng đáng với mọi điều tốt đẹp nhất 🎄'
    ],
    snowmanLines: [
        'Ối! Nhột quá ⛄',
        'Mình lạnh lắm, nhưng tim ấm lắm 💙',
        'Giáng Sinh vui vẻ nhé! ❄️',
        'Đừng lấy mũi cà rốt của mình mà 🥕',
        'Ôm mình đi, mình không tan đâu!',
        'Bạn có mang khăn không đó? 🧣'
    ],
    petals: ['🌸', '💖', '✨', '🌷', '❄️'],
    petalCount: 26,
    confettiCount: 110
};
/* ================== */

export function createEffects({ scene, cam, renderer, ctl, $, R, burst, sfx, glow, GT, tree, star, LI, NL, lcol, bells, gh, mobile, closeAll, snowman }) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dom = renderer.domElement;
    const V = () => new THREE.Vector3();
    const tmpA = V(), tmpB = V();
    let t = 0, active = false;

    const rcast = new THREE.Raycaster();
    const mvv = new THREE.Vector2();
    const setRay = e => { mvv.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); rcast.setFromCamera(mvv, cam); };
    const toScreen = (v, out) => {
        out.copy(v).project(cam);
        return { x: (out.x * .5 + .5) * innerWidth, y: (-out.y * .5 + .5) * innerHeight, ok: out.z < 1 };
    };

    /* ---------- CSS ---------- */
    const st = document.createElement('style');
    st.textContent = `
#fe-toast{position:fixed;left:50%;bottom:64px;transform:translate(-50%,10px);z-index:80;max-width:88vw;padding:9px 18px;border-radius:22px;background:rgba(10,18,48,.85);border:1px solid rgba(246,200,95,.5);color:#fbf1d9;font:italic 18px Georgia,serif;text-align:center;opacity:0;pointer-events:none;transition:opacity .35s,transform .35s}
#fe-toast.on{opacity:1;transform:translate(-50%,0)}
.fe-say{position:fixed;pointer-events:none;z-index:62;font:italic 24px Georgia,serif;color:#ffe8a0;text-shadow:0 0 14px rgba(255,190,80,.95);white-space:nowrap;animation:feSay 2s ease-out forwards}
@keyframes feSay{0%{opacity:0;transform:translate(-50%,0) scale(.6)}15%{opacity:1;transform:translate(-50%,-10px) scale(1.1)}100%{opacity:0;transform:translate(-50%,-70px) scale(1)}}
.fe-wish{position:fixed;left:50%;top:30%;z-index:90;max-width:84vw;padding:18px 26px;border-radius:16px;text-align:center;background:radial-gradient(circle at 50% 0,#fffaf0,#f6ead0);color:#7a2430;border:2px solid #c9a24a;box-shadow:0 0 50px rgba(246,200,95,.8);font:italic 26px/1.4 Georgia,serif;pointer-events:none;animation:feWish 5s ease forwards}
.fe-wish small{display:block;margin-bottom:6px;font-size:15px;letter-spacing:.2em;color:#b3243f;font-style:normal}
@keyframes feWish{0%{opacity:0;transform:translate(-50%,20px) scale(.7)}10%{opacity:1;transform:translate(-50%,0) scale(1.04)}15%{transform:translate(-50%,0) scale(1)}85%{opacity:1}100%{opacity:0;transform:translate(-50%,-16px)}}
#ui button.on{background:rgba(246,200,95,.4);box-shadow:0 0 18px rgba(246,200,95,.8)}
#pv .fe-petals{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.fe-petals span{position:absolute;top:-8%;opacity:0;animation:fePetal linear infinite}
@keyframes fePetal{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:.9}90%{opacity:.9}100%{transform:translate(var(--sx),112vh) rotate(360deg);opacity:0}}`;
    document.head.appendChild(st);

    /* ---------- DOM helpers ---------- */
    const toastEl = document.createElement('div');
    toastEl.id = 'fe-toast';
    document.body.appendChild(toastEl);
    let toastT = 0;
    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('on');
        clearTimeout(toastT);
        toastT = setTimeout(() => toastEl.classList.remove('on'), 3400);
    }
    function say(text, x, y) {
        const s = document.createElement('div');
        s.className = 'fe-say';
        s.textContent = text;
        s.style.left = Math.max(80, Math.min(x, innerWidth - 80)) + 'px';
        s.style.top = (y - 30) + 'px';
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 2100);
    }
    function showWish(text) {
        const d = document.createElement('div');
        d.className = 'fe-wish';
        d.innerHTML = '<small>✦ ĐIỀU ƯỚC CỦA BẠN ✦</small>';
        d.appendChild(document.createTextNode(text));
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 5100);
    }

    const ui = $('ui');
    function addBtn(id, label, tip, onClick) {
        const b = document.createElement('button');
        b.id = id; b.type = 'button'; b.textContent = label; b.dataset.tip = tip;
        b.onclick = onClick;
        ui.appendChild(b);
        return b;
    }

    /* =========================================================
       3. ĐÈN CÂY NHIỀU CHẾ ĐỘ
       ========================================================= */
    const MODES = ['Màu mặc định', 'Vàng ấm', 'Cầu vồng chạy', 'Nhấp nháy theo nhịp'];
    let mode = 0;
    const cc = new THREE.Color();
    function applyColors() {
        for (let i = 0; i < NL; i++) {
            if (mode === 1) cc.setHex(i % 3 ? 0xffc46b : 0xffe9b0).multiplyScalar(1.5);
            else if (mode === 2) cc.setHSL((i / NL) % 1, 1, .55).multiplyScalar(1.5);
            else if (mode === 3) cc.setHex(lcol[i % 5]).multiplyScalar(1.7);
            else cc.setHex(lcol[i % 5]).multiplyScalar(1.4);
            LI.setColorAt(i, cc);
        }
        if (LI.instanceColor) LI.instanceColor.needsUpdate = true;
    }
    function cycleLights() {
        mode = (mode + 1) % MODES.length;
        applyColors();
        toast('💡 Đèn cây: ' + MODES[mode]);
        sfx(523 + mode * 130);
    }
    function lightMul(i) {
        if (mode === 2) return .5 + .95 * Math.max(0, Math.sin(t * 5 - i * .35));
        if (mode === 3) {
            const p = Math.pow(Math.max(0, Math.sin(t * 12.566)), 3);
            return .3 + 1.35 * (i % 2 ? p : 1 - p * .85);
        }
        return 1;
    }

    /* =========================================================
       2. CỰC QUANG
       ========================================================= */
    const auroraMat = new THREE.ShaderMaterial({
        uniforms: { uT: { value: 0 } },
        transparent: true, depthWrite: false, side: THREE.BackSide,
        blending: THREE.AdditiveBlending, fog: false,
        vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: `
varying vec2 vUv; uniform float uT;
float h(float x){ return sin(x)*.5+.5; }
void main(){
  float a=vUv.x*6.2831853;
  float wave=sin(a*3.+uT*.35)*.6+sin(a*7.-uT*.5)*.3+sin(a*13.+uT*.8)*.15;
  float ray=pow(h(a*22.+wave*5.+uT*.6),2.5);
  float mask=smoothstep(.15,.85,h(a*2.+1.3+sin(uT*.07)*1.5));
  float vy=vUv.y;
  float edge=smoothstep(0.,.25,vy)*(1.-smoothstep(.55,1.,vy));
  float k=(.25+.75*ray)*mask*edge;
  vec3 col=mix(vec3(.1,1.,.55),vec3(.55,.3,1.),smoothstep(.2,.9,vy+wave*.15));
  gl_FragColor=vec4(col*1.2,k*.8);
}`
    });
    const aurora = new THREE.Mesh(new THREE.CylinderGeometry(150, 150, 50, 96, 1, true), auroraMat);
    aurora.position.y = 22;
    aurora.visible = FXC.aurora;
    aurora.renderOrder = -1;
    scene.add(aurora);
    function toggleAurora() {
        aurora.visible = !aurora.visible;
        $('fe-ba').classList.toggle('on', aurora.visible);
        toast(aurora.visible ? '🌌 Đã bật cực quang' : '🌌 Đã tắt cực quang');
    }

    /* =========================================================
       1. SAO BĂNG ĐIỀU ƯỚC
       ========================================================= */
    const ss = { on: false, p: V(), v: V(), age: 0, life: 3.2, firstShown: false };
    const ssHead = glow(0xfff2c0, 3.4, 1);
    ssHead.visible = false;
    scene.add(ssHead);
    const ssTrail = Array.from({ length: 10 }, (_, i) => {
        const s = glow(0xbfd8ff, 2.6 * (1 - i / 11), .6);
        s.visible = false;
        scene.add(s);
        return s;
    });
    let nextStar = 1e9;
    function spawnStar() {
        tmpA.set(-cam.position.x, 0, -cam.position.z);
        if (tmpA.lengthSq() < 1) tmpA.set(0, 0, -1);
        tmpA.normalize();
        const px = -tmpA.z, pz = tmpA.x, side = Math.random() < .5 ? 1 : -1;
        const bx = cam.position.x + tmpA.x * 80, bz = cam.position.z + tmpA.z * 80;
        ss.p.set(bx + px * 45 * side, 18 + Math.random() * 6, bz + pz * 45 * side);
        tmpB.set(bx - px * 45 * side, 8 + Math.random() * 4, bz - pz * 45 * side);
        ss.v.copy(tmpB).sub(ss.p).divideScalar(ss.life);
        ss.age = 0;
        ss.on = true;
        ssHead.visible = true;
        ssTrail.forEach(s => (s.visible = true));
        if (!ss.firstShown) { ss.firstShown = true; toast('✨ Có sao băng! Chạm nhanh vào nó để nhận điều ước'); }
    }
    function hideStar() {
        ss.on = false;
        ssHead.visible = false;
        ssTrail.forEach(s => (s.visible = false));
    }
    function catchStar(x, y) {
        burst(ss.p.clone(), 40, 4, 1.6);
        confetti(ss.p.clone());
        hideStar();
        [784, 988, 1319].forEach((f, i) => setTimeout(() => sfx(f), i * 110));
        showWish(FXC.wishes[Math.floor(Math.random() * FXC.wishes.length)]);
    }

    /* =========================================================
       9. PHÁO GIẤY
       ========================================================= */
    const CN = mobile ? Math.round(FXC.confettiCount * .6) : FXC.confettiCount;
    const cMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(.14, .22), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CN);
    cMesh.frustumCulled = false;
    const cDum = new THREE.Object3D();
    const cPal = [0xff3b3b, 0xffd24a, 0x4aa8ff, 0xff7ad9, 0x6dff9a, 0xffffff];
    const cs = Array.from({ length: CN }, () => ({ p: V(), v: V(), r: V(), rv: V(), life: 0, max: 1 }));
    for (let i = 0; i < CN; i++) {
        cDum.position.set(0, -50, 0); cDum.scale.setScalar(0); cDum.updateMatrix();
        cMesh.setMatrixAt(i, cDum.matrix);
        cMesh.setColorAt(i, new THREE.Color(cPal[i % cPal.length]));
    }
    if (cMesh.instanceColor) cMesh.instanceColor.needsUpdate = true;
    scene.add(cMesh);
    function confetti(pos, n = CN) {
        let c = 0;
        for (const p of cs) {
            if (p.life > 0) continue;
            p.p.copy(pos);
            p.v.set(R.randFloatSpread(7), 4 + Math.random() * 6, R.randFloatSpread(7));
            p.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
            p.rv.set(R.randFloatSpread(14), R.randFloatSpread(14), R.randFloatSpread(14));
            p.max = p.life = 2.6 + Math.random() * 1.4;
            if (++c >= n) break;
        }
    }
    function updateConfetti(dt) {
        let dirty = false;
        for (let i = 0; i < CN; i++) {
            const p = cs[i];
            if (p.life <= 0) continue;
            p.life -= dt;
            p.v.y -= 7 * dt;
            p.v.multiplyScalar(1 - .6 * dt);
            p.p.addScaledVector(p.v, dt);
            p.r.addScaledVector(p.rv, dt);
            if (p.p.y < .12) { p.p.y = .12; p.v.set(0, 0, 0); p.rv.multiplyScalar(.9); }
            cDum.position.copy(p.p);
            cDum.rotation.set(p.r.x, p.r.y, p.r.z);
            cDum.scale.setScalar(p.life > 0 ? Math.min(1, p.life / .5) : 0);
            cDum.updateMatrix();
            cMesh.setMatrixAt(i, cDum.matrix);
            dirty = true;
        }
        if (dirty) cMesh.instanceMatrix.needsUpdate = true;
    }

    /* =========================================================
       12. CHUÔNG LENG KENG
       ========================================================= */
    const bellAmp = new Map();
    function ringBell(b, x, y) {
        bellAmp.set(b, 1);
        bells.forEach(o => { if (o !== b) bellAmp.set(o, Math.max(bellAmp.get(o) || 0, .35)); });
        say('Leng keng! 🔔', x, y);
        sfx(1319);
        setTimeout(() => sfx(1568), 130);
        tmpA.setFromMatrixPosition(b.matrixWorld);
        burst(tmpA.clone(), 10, 1.4, 1);
    }
    const bellSwing = b => (bellAmp.get(b) || 0) * Math.sin(t * 16) * .7;

    /* =========================================================
       4. DẤU CHÂN TRÊN TUYẾT
       ========================================================= */
    const footTex = (() => {
        const c = document.createElement('canvas');
        c.width = 64; c.height = 128;
        const g = c.getContext('2d');
        g.fillStyle = 'rgba(105,130,200,.8)';
        g.beginPath(); g.ellipse(32, 92, 15, 27, 0, 0, 6.3); g.fill();
        g.beginPath(); g.ellipse(32, 46, 14, 17, 0, 0, 6.3); g.fill();
        [[15, 22], [26, 14], [38, 14], [49, 22]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, 6.3); g.fill(); });
        return new THREE.CanvasTexture(c);
    })();
    const feet = Array.from({ length: 16 }, () => {
        const m = new THREE.Mesh(
            new THREE.PlaneGeometry(.55, 1.1).rotateX(-Math.PI / 2),
            new THREE.MeshBasicMaterial({ map: footTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })
        );
        m.visible = false;
        scene.add(m);
        return { m, life: 0 };
    });
    let fi = 0, lastFoot = null, footSide = 1;
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    function groundPoint(out) {
        const p = rcast.ray.intersectPlane(groundPlane, out);
        return p && p.distanceTo(cam.position) < 80 ? out : null;
    }
    function footprint() {
        const p = groundPoint(tmpA);
        if (!p || Math.hypot(p.x, p.z) > 21) return;
        const f = feet[fi++ % feet.length];
        let ang = Math.random() * 6.28;
        if (lastFoot && t - lastFoot.t < 8) {
            const dx = p.x - lastFoot.x, dz = p.z - lastFoot.z;
            if (dx * dx + dz * dz > .25) ang = Math.atan2(-dx, -dz);
        }
        footSide = -footSide;
        f.m.position.set(p.x + Math.cos(ang) * .25 * footSide, gh(p.x, p.z) + .05, p.z - Math.sin(ang) * .25 * footSide);
        f.m.rotation.y = ang;
        f.m.scale.x = footSide;
        f.life = 28;
        f.m.visible = true;
        lastFoot = { x: p.x, z: p.z, t };
    }
    function updateFeet(dt) {
        feet.forEach(f => {
            if (f.life <= 0) return;
            f.life -= dt;
            if (f.life <= 0) { f.m.visible = false; return; }
            f.m.material.opacity = Math.min(1, f.life / 6);
        });
    }

    /* =========================================================
       7. NGƯỜI TUYẾT SỐNG
       ========================================================= */
    const sm = { t: -1, kind: 'tap', nose: null, arms: [], armBase: [], popped: false, carrot: null };
    let smBase = null;
    const smGroup = () => (snowman ? snowman() : null);
    function smInit() {
        const g = smGroup();
        if (!g) return false;
        if (smBase) return true;
        smBase = { ry: g.rotation.y, sc: g.scale.clone() };
        if (g.children.length >= 11) {
            sm.nose = g.children[3];
            sm.arms = [g.children[9], g.children[10]];
            sm.armBase = sm.arms.map(a => a.rotation.z);
        }
        return true;
    }
    function smPop() {
        if (!sm.nose || sm.popped) return;
        sm.popped = true;
        sm.nose.getWorldPosition(tmpA);
        sm.nose.visible = false;
        const c = new THREE.Mesh(new THREE.ConeGeometry(.07, .4, 8), new THREE.MeshBasicMaterial({ color: 0xff7a1a }));
        c.position.copy(tmpA);
        scene.add(c);
        sm.carrot = { m: c, v: new THREE.Vector3(R.randFloatSpread(2.5), 4.5, 3 + Math.random() * 1.5), life: 2.4 };
        burst(tmpA.clone(), 8, 1.5, .8);
        sfx(988);
    }
    function smReact(kind) {
        if (!smInit()) return;
        const g = smGroup();
        sm.t = 0; sm.kind = kind; sm.popped = false;
        if (sm.nose) sm.nose.visible = true;
        tmpA.copy(g.position).y += 3.1;
        const s = toScreen(tmpA, tmpB);
        const line = kind === 'hit' ? 'Ối! Trúng rồi ⛄' : FXC.snowmanLines[Math.floor(Math.random() * FXC.snowmanLines.length)];
        if (s.ok) say(line, s.x, s.y);
        tmpA.copy(g.position).y += 1.5;
        burst(tmpA.clone(), 14, 2, 1.1);
        sfx(kind === 'hit' ? 330 : 659);
    }
    function updateSnowman(dt) {
        const g = smGroup();
        if (!g || !smInit()) return;
        if (sm.t >= 0) {
            sm.t += dt;
            const k = sm.t;
            const spin = sm.kind === 'tap' ? (1 - Math.pow(1 - Math.min(1, k / 1.1), 3)) * Math.PI * 2 : 0;
            g.rotation.y = smBase.ry + spin;
            g.rotation.z = sm.kind === 'hit' ? Math.sin(k * 34) * .2 * Math.exp(-k * 3) : 0;
            g.position.y = Math.abs(Math.sin(k * 8)) * Math.exp(-k * 2.2) * (sm.kind === 'hit' ? .3 : .7);
            const sq = 1 + .1 * Math.sin(k * 16) * Math.exp(-k * 3);
            g.scale.set(smBase.sc.x / sq, smBase.sc.y * sq, smBase.sc.z / sq);
            if (sm.arms.length) {
                const w = k < 1.6 ? 1 : 0;
                sm.arms[0].rotation.z = sm.armBase[0] - .9 * Math.abs(Math.sin(k * 9)) * w;
                sm.arms[1].rotation.z = sm.armBase[1] + .9 * Math.abs(Math.sin(k * 9 + 1)) * w;
            }
            if (k > .45) smPop();
            if (sm.popped && k > 2.4 && sm.nose && !sm.nose.visible) { sm.nose.visible = true; burst(tmpA.setFromMatrixPosition(sm.nose.matrixWorld).clone(), 6, 1, .7); }
            if (k > 2.6) {
                g.rotation.y = smBase.ry; g.rotation.z = 0; g.position.y = 0; g.scale.copy(smBase.sc);
                sm.arms.forEach((a, i) => (a.rotation.z = sm.armBase[i]));
                sm.t = -1;
            }
        } else {
            g.rotation.z = Math.sin(t * 1.2) * .025;
        }
        if (sm.carrot) {
            const c = sm.carrot;
            c.life -= dt;
            c.v.y -= 12 * dt;
            c.m.position.addScaledVector(c.v, dt);
            if (c.m.position.y < .15) { c.m.position.y = .15; c.v.set(0, 0, 0); } else { c.m.rotation.z += 9 * dt; c.m.rotation.x += 6 * dt; }
            if (c.life <= 0) { scene.remove(c.m); sm.carrot = null; }
        }
    }

    /* =========================================================
       6. NÉM CẦU TUYẾT
       ========================================================= */
    let throwMode = false, writeMode = false, treeShake = 0;
    const balls = Array.from({ length: 6 }, () => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(.24, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        m.visible = false;
        scene.add(m);
        return { m, on: false, t: 0, dur: 1, s: V(), e: V(), arc: 0 };
    });
    function aimPoint(e) {
        setRay(e);
        const hits = rcast.intersectObjects(scene.children, true);
        const h = hits.find(i => i.object.isMesh && i.object.visible && !i.object.material.transparent && !i.object.material.isShaderMaterial);
        return h ? h.point.clone() : rcast.ray.at(70, V());
    }
    function throwBall(e) {
        const b = balls.find(b => !b.on);
        if (!b) return;
        const target = aimPoint(e);
        b.s.copy(cam.position).addScaledVector(rcast.ray.direction, 1.5);
        b.s.y -= .8;
        b.e.copy(target);
        const d = b.s.distanceTo(b.e);
        b.dur = Math.max(.35, Math.min(2.2, d / 30));
        b.arc = Math.min(7, d * .12);
        b.t = 0; b.on = true; b.m.visible = true;
        sfx(280);
    }
    function ballHit(p) {
        burst(p, 20, 3, 1.3);
        sfx(220 + Math.random() * 120);
        const g = smGroup();
        if (g && smInit() && Math.hypot(p.x - g.position.x, p.y - (g.position.y + 1.2), p.z - g.position.z) < 1.9) smReact('hit');
        const rr = Math.max(.3, 3.9 * (1 - (p.y - 1.3) / 8.4) * .9) + 1;
        if (Math.hypot(p.x, p.z) < rr && p.y > 1 && p.y < 11) {
            treeShake = 1;
            burst(tmpA.copy(p).setY(p.y + 1.2).clone(), 16, 1.5, 1.6);
        }
    }
    function updateBalls(dt) {
        balls.forEach(b => {
            if (!b.on) return;
            b.t += dt;
            const k = Math.min(1, b.t / b.dur);
            b.m.position.lerpVectors(b.s, b.e, k);
            b.m.position.y += 4 * b.arc * k * (1 - k);
            if (Math.random() < .6) burst(b.m.position, 1, .3, .5);
            if (k >= 1) { b.on = false; b.m.visible = false; ballHit(b.e.clone()); }
        });
        if (treeShake > 0) {
            treeShake = Math.max(0, treeShake - dt * 1.4);
            tree.rotation.z = Math.sin(t * 24) * .03 * treeShake;
            tree.rotation.x = Math.cos(t * 21) * .02 * treeShake;
        }
    }
    function updateCursor() { dom.style.cursor = (writeMode || throwMode) ? 'crosshair' : 'grab'; }
    function setThrow(on) {
        throwMode = on;
        $('fe-bt').classList.toggle('on', on);
        if (on) { setWrite(false); toast('☃ Ném cầu tuyết: chạm vào bất cứ đâu để ném! Thử ném trúng người tuyết nhé'); }
        updateCursor();
    }

    /* =========================================================
       8. VIẾT CHỮ BẰNG ÁNH SÁNG
       ========================================================= */
    const MAXP = mobile ? 1600 : 2800, WD = 24;
    const wGeo = new THREE.BufferGeometry();
    const wPos = new Float32Array(MAXP * 3), wCol = new Float32Array(MAXP * 3), wBirth = new Float32Array(MAXP).fill(-1e4);
    wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3));
    wGeo.setAttribute('col', new THREE.BufferAttribute(wCol, 3));
    wGeo.setAttribute('birth', new THREE.BufferAttribute(wBirth, 1));
    const px = () => renderer.getPixelRatio() * innerHeight * .5;
    const wMat = new THREE.ShaderMaterial({
        uniforms: {
        uT: { value: 0 },
        uLife: { value: 14 },
        uPx: { value: px() },
        uSize: { value: 1.1 },
        uMap: { value: GT }
    },
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
        vertexShader: `attribute float birth; attribute vec3 col; uniform float uT,uLife,uPx,uSize; varying float vK; varying vec3 vC;
void main(){ float k=clamp(1.-(uT-birth)/uLife,0.,1.); vK=k; vC=col; vec4 mv=modelViewMatrix*vec4(position,1.);
gl_PointSize=uSize*uPx/-mv.z*(.8+.8*k)*step(.001,k); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `uniform sampler2D uMap; varying float vK; varying vec3 vC;
void main(){ vec4 tx=texture2D(uMap,gl_PointCoord); gl_FragColor=vec4(vC*vK*2.0,tx.a*vK*1.5); }`
    });
    const wPts = new THREE.Points(wGeo, wMat);
    wPts.frustumCulled = false;
    scene.add(wPts);
    addEventListener('resize', () => { wMat.uniforms.uPx.value = px(); });

    let wi = 0, drawing = false, lastW = null, wDirty = false;
    const wc = new THREE.Color();
    function addPt(p) {
        const i = wi++ % MAXP;
        wPos[i * 3] = p.x; wPos[i * 3 + 1] = p.y; wPos[i * 3 + 2] = p.z;
        wc.setHSL((.08 + t * .1) % 1, 1.0, .52);
        wCol[i * 3] = wc.r; wCol[i * 3 + 1] = wc.g; wCol[i * 3 + 2] = wc.b;
        wBirth[i] = t;
        wDirty = true;
    }
    function wPoint(e, out) { setRay(e); return rcast.ray.at(WD, out); }
    dom.addEventListener('pointerdown', e => {
        if (!writeMode) return;
        drawing = true;
        lastW = wPoint(e, V());
        addPt(lastW);
        try { dom.setPointerCapture(e.pointerId); } catch (_) { /* bỏ qua */ }
    });
    dom.addEventListener('pointermove', e => {
        if (!writeMode || !drawing) return;
        const p = wPoint(e, V());
        const d = p.distanceTo(lastW), n = Math.max(1, Math.ceil(d / .2));
        for (let k = 1; k <= n; k++) addPt(tmpA.lerpVectors(lastW, p, k / n));
        lastW.copy(p);
    });
    ['pointerup', 'pointercancel'].forEach(ev => dom.addEventListener(ev, () => { drawing = false; }));
    function setWrite(on) {
        writeMode = on;
        ctl.enabled = !on;
        $('fe-bw').classList.toggle('on', on);
        if (on) { setThrow(false); ctl.autoRotate = false; toast('✍ Viết chữ bằng ánh sáng: giữ và vẽ trên màn hình. Bấm lại nút để xoay cảnh'); }
        drawing = false;
        updateCursor();
    }

    /* =========================================================
       14. CÁNH HOA RƠI SAU THIỆP
       ========================================================= */
    function petals(on) {
        const pv = $('pv');
        let box = pv.querySelector('.fe-petals');
        if (!on) { if (box) box.remove(); return; }
        if (box || reduce) return;
        box = document.createElement('div');
        box.className = 'fe-petals';
        for (let i = 0; i < FXC.petalCount; i++) {
            const s = document.createElement('span');
            s.textContent = FXC.petals[Math.floor(Math.random() * FXC.petals.length)];
            s.style.left = Math.random() * 100 + '%';
            s.style.fontSize = (14 + Math.random() * 16) + 'px';
            s.style.animationDuration = (7 + Math.random() * 7) + 's';
            s.style.animationDelay = (-Math.random() * 12) + 's';
            s.style.setProperty('--sx', (Math.random() * 80 - 40) + 'px');
            box.appendChild(s);
        }
        pv.prepend(box);
    }

    /* =========================================================
       15. ẢNH GHÉP XONG BAY LÊN THÀNH NGÔI SAO
       ========================================================= */
    let photoStar = null;
    function makePhotoStar(url) {
        const im = new Image();
        im.onload = () => {
            const S = 512, c = document.createElement('canvas');
            c.width = c.height = S;
            const g = c.getContext('2d');
            const path = () => {
                g.beginPath();
                for (let i = 0; i < 10; i++) {
                    const r = i % 2 ? 105 : 240, a = i / 10 * Math.PI * 2 - Math.PI / 2;
                    const x = S / 2 + r * Math.cos(a), y = S / 2 + 12 + r * Math.sin(a);
                    i ? g.lineTo(x, y) : g.moveTo(x, y);
                }
                g.closePath();
            };
            g.save(); path(); g.clip();
            const s = Math.max(S / im.width, S / im.height);
            g.drawImage(im, (S - im.width * s) / 2, (S - im.height * s) / 2, im.width * s, im.height * s);
            g.restore();
            path();
            g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#f6c85f'; g.shadowColor = '#ffd36a'; g.shadowBlur = 24; g.stroke();
            const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, fog: false }));
            const halo = glow(0xffd75e, 1.9, .55);
            halo.position.z = -.01;
            spr.add(halo);
            if (photoStar) scene.remove(photoStar.spr);
            const from = V().copy(cam.position);
            tmpA.set(0, 0, -1).applyQuaternion(cam.quaternion);
            from.addScaledVector(tmpA, 7);
            const to = V().set(
                star.position.x * 1.25,
                star.position.y + 1.2,
                star.position.z * 1.25
            );
            spr.position.copy(from);
            spr.scale.setScalar(4);
            scene.add(spr);
            photoStar = { spr, t: 0, dur: 2.4, from, to, landed: false };
            star.visible = false;
        };
        im.src = url;
    }
    document.addEventListener('puzzle-win', e => {
        const url = e.detail && e.detail.url;
        if (!url) return;
        setTimeout(() => { closeAll(); makePhotoStar(url); }, 2800);
    });
    function updatePhotoStar(dt) {
        if (!photoStar) return;
        const p = photoStar;
        if (!p.landed) {
            p.t += dt;
            const k = Math.min(1, p.t / p.dur), e = k * k * (3 - 2 * k);
            p.spr.position.lerpVectors(p.from, p.to, e);
            p.spr.position.y += Math.sin(e * Math.PI) * 3;
            p.spr.scale.setScalar(4 - 2.1 * e);
            if (Math.random() < .6) burst(p.spr.position, 1, .6, .9);
            if (k >= 1) {
                p.landed = true;
                burst(p.to.clone(), 45, 3.5, 1.6);
                confetti(p.to.clone(), 70);
                [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => sfx(f), i * 120));
            }
        } else {
            p.spr.position.copy(p.to);
            p.spr.scale.setScalar(1.9 + .1 * Math.sin(t * 3));
            p.spr.material.rotation = Math.sin(t * .8) * .08;
        }
    }

    /* ---------- nút bấm và phím tắt ---------- */
    addBtn('fe-bl', '💡', 'Đổi kiểu đèn cây', cycleLights);
    addBtn('fe-bt', '☃', 'Ném cầu tuyết', () => setThrow(!throwMode));
    addBtn('fe-bw', '✍', 'Viết chữ bằng ánh sáng', () => setWrite(!writeMode));
    addBtn('fe-ba', '🌌', 'Bật / tắt cực quang', toggleAurora).classList.toggle('on', aurora.visible);

    addEventListener('keydown', e => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const el = e.target;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return;
        if (document.querySelector('.modal.on')) return;
        const k = e.key.toLowerCase();
        if (k === 'l') cycleLights();
        else if (k === 'b') setThrow(!throwMode);
        else if (k === 'w') setWrite(!writeMode);
        else if (k === 'a') toggleAurora();
    });

    /* ---------- chạm vào nền (gọi từ pick trong scene.js) ---------- */
    function tap(e) {
        if (writeMode) return true;
        setRay(e);
        const x = e.clientX, y = e.clientY;

        if (ss.on) {
            const s = toScreen(ss.p, tmpB);
            if (s.ok && Math.hypot(s.x - x, s.y - y) < (mobile ? 75 : 58)) { catchStar(s.x, s.y); return true; }
        }
        for (const b of bells) {
            b.getWorldPosition(tmpA);
            const s = toScreen(tmpA, tmpB);
            if (s.ok && Math.hypot(s.x - x, s.y - y) < (mobile ? 40 : 30)) { ringBell(b, s.x, s.y); return true; }
        }
        const g = smGroup();
        if (g && !throwMode) {
            let near = rcast.intersectObject(g, true).length > 0;
            if (!near) {
                tmpA.copy(g.position).y += 1.3;
                const s = toScreen(tmpA, tmpB);
                near = s.ok && Math.hypot(s.x - x, s.y - y) < (mobile ? 55 : 42);
            }
            if (near) { smReact('tap'); return true; }
        }
        if (throwMode) { throwBall(e); return true; }
        footprint();
        return false;
    }

    /* ---------- cập nhật mỗi khung hình ---------- */
    function update(dt) {
        t += dt;
        auroraMat.uniforms.uT.value = t;
        wMat.uniforms.uT.value = t;
        if (writeMode) ctl.autoRotate = false;

        if (active && !ss.on && t > nextStar) {
            spawnStar();
            nextStar = t + FXC.starGapMin + Math.random() * FXC.starGapRand;
        }
        if (ss.on) {
            ss.age += dt;
            ss.p.addScaledVector(ss.v, dt);
            ssHead.position.copy(ss.p);
            const k = ss.age / ss.life, a = Math.min(1, (1 - k) * 3, k * 8);
            ssHead.material.opacity = Math.max(0, a);
            ssTrail.forEach((s, i) => {
                s.position.copy(ss.p).addScaledVector(ss.v, -(i + 1) * .05);
                s.material.opacity = Math.max(0, a) * (1 - i / ssTrail.length) * .7;
            });
            if (ss.age > ss.life) hideStar();
        }

        updateConfetti(dt);
        updateFeet(dt);
        updateSnowman(dt);
        updateBalls(dt);
        updatePhotoStar(dt);

        if (wDirty) {
            wGeo.attributes.position.needsUpdate = true;
            wGeo.attributes.col.needsUpdate = true;
            wGeo.attributes.birth.needsUpdate = true;
            wDirty = false;
        }
        bellAmp.forEach((v, b) => {
            const nv = v * Math.exp(-dt * 1.8);
            if (nv < .01) bellAmp.delete(b); else bellAmp.set(b, nv);
        });
    }

    return {
        start() { active = true; nextStar = t + FXC.starFirstDelay; },
        update, tap, lightMul, bellSwing, confetti, petals
    };
}