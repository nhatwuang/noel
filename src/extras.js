// Tính năng thêm: (1) pháo hoa viết tên từng bạn, (2) trò chơi ghép ảnh cho Khánh Nhi.
// Dùng trong scene.js qua createExtras(...). Sửa nội dung ở khối CONFIG bên dưới.

/* ===== CONFIG ===== */
const PUZZLE = {
    src: import.meta.env.BASE_URL + 'images/20-3.jpg',   // ảnh dùng để ghép
    size: 3,                  // 3 = lưới 3x3 (đổi 4 nếu muốn khó hơn)
    title: 'Ghép ảnh nào!',
    hint: 'Chạm vào hai mảnh để đổi chỗ, ghép lại thành bức ảnh nhé.',
    winTitle: 'Hoàn thành! 🎉',
    winText: 'Bạn ghép xong rồi, giỏi quá! Giáng Sinh vui vẻ nhé, Khánh Nhi 💖'
};
const NAME_FW = {
    firstDelay: 6,            // giây sau khi vào web thì bắn pháo hoa tên đầu tiên
    gapMin: 5,                // khoảng cách giữa hai lần bắn (giây)
    gapRand: 4,
    points: 1800,              // số hạt cho mỗi tên
    size: 0.8,                // kích thước hạt trên máy tính (điện thoại tự nhỏ hơn)
    width: 24,                // độ rộng chữ trên bầu trời (đơn vị 3D)
    faceBoard: true,          // true: chữ nằm sau cây, quay mặt về phía bảng "Người Đặc Biệt" (+z)
                              // false: chữ tự quay mặt về phía camera lúc bắn
    x: 9,                     // lệch sang trái/phải cây bao nhiêu (để không bị cây che)
    y: 14.5,                  // độ cao của chữ
    z: -16                    // khoảng cách phía sau cây (âm = sau cây, bảng ở z = +7)
};
/* ================== */

export function createExtras({ scene, cam, GT, MEMBERS, mobile, R, Y, burst, sfx, $ }) {

    /* ---------- CSS ---------- */
    const st = document.createElement('style');
    st.textContent = `
#pgb{display:none;flex:none;margin:10px auto 0;padding:9px 22px;border-radius:30px;border:1px solid #b3243f;background:linear-gradient(#c8374f,#a52d32);color:#fff;font:inherit;font-size:17px;box-shadow:0 4px 14px rgba(165,45,50,.4);animation:pgPulse 2s infinite}
#pgb.show{display:block}
@keyframes pgPulse{50%{box-shadow:0 4px 26px rgba(200,55,79,.9)}}
#pz.modal{z-index:1100}
#pz .paper{max-width:420px;padding:36px 22px 24px}
#pz .paper h2{font-size:30px}
#pzg{position:relative;display:grid;gap:3px;width:min(340px,78vw);aspect-ratio:1/1;margin:14px auto;padding:3px;background-color:#c9a24a;background-size:cover;background-position:center;border-radius:6px;touch-action:manipulation}
#pzg.peek{background-image:var(--pz)}
#pzg.peek .pzt{opacity:0}
#pzg.done{gap:0;box-shadow:0 0 40px rgba(246,200,95,.9)}
#pzg.done .pzt{border-radius:0;cursor:default}
.pzt{border-radius:3px;cursor:pointer;background-repeat:no-repeat;transition:transform .2s,box-shadow .2s,opacity .2s}
.pzt:hover{filter:brightness(1.08)}
.pzt.sel{transform:scale(.9);box-shadow:0 0 0 3px #9b2c2c,0 0 18px rgba(155,44,44,.7);position:relative;z-index:1}
.pzbar{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap}
.pzbar button{padding:7px 14px;border-radius:20px;border:1px solid #9b2c2c;background:transparent;color:#9b2c2c;font-size:16px;user-select:none;-webkit-user-select:none}
#pzc{font-size:16px;color:#6b4426;font-style:italic}`;
    document.head.appendChild(st);

    /* ---------- GAME GHÉP ẢNH ---------- */
    const pgb = document.createElement('button');
    pgb.id = 'pgb';
    pgb.type = 'button';
    pgb.textContent = '🧩 Chơi ghép ảnh';
    $('pcard').appendChild(pgb);

    const pz = document.createElement('div');
    pz.id = 'pz';
    pz.className = 'modal';
    pz.innerHTML = `<div class="paper"><button class="x" id="pzx" type="button">×</button><div class="orn">🧩 ♥ 🧩</div><h2 id="pzt"></h2><p id="pzm"></p><div id="pzg"></div><div class="pzbar"><button id="pzv" type="button">👁 Giữ để xem ảnh gốc</button><button id="pzs" type="button">🔀 Xáo lại</button><span id="pzc"></span></div></div>`;
    document.body.appendChild(pz);

    // Bấm nền mờ / nút × chỉ đóng trò chơi, không đóng thiệp phía sau
    const closePuzzle = () => pz.classList.remove('on');
    pz.addEventListener('pointerdown', e => {
        if (e.target === pz) { e.stopImmediatePropagation(); closePuzzle(); }
    });
    $('pzx').onclick = e => { e.stopPropagation(); closePuzzle(); };

    const N = PUZZLE.size;
    const grid = $('pzg');
    grid.style.gridTemplateColumns = `repeat(${N},1fr)`;
    const state = { order: [], sel: -1, moves: 0, done: false, url: '', ready: false };

    const setMsg = t => { $('pzm').textContent = t; };

    function render() {
        grid.innerHTML = '';
        grid.classList.toggle('done', state.done);
        state.order.forEach((piece, pos) => {
            const d = document.createElement('div');
            d.className = 'pzt' + (pos === state.sel ? ' sel' : '');
            const r = Math.floor(piece / N), c = piece % N;
            d.style.backgroundImage = `url(${state.url})`;
            d.style.backgroundSize = `${N * 100}% ${N * 100}%`;
            d.style.backgroundPosition = `${c * 100 / (N - 1)}% ${r * 100 / (N - 1)}%`;
            d.onclick = () => tap(pos);
            grid.appendChild(d);
        });
        $('pzc').textContent = state.moves + ' lượt';
    }

    function tap(pos) {
        if (state.done || !state.ready) return;
        if (state.sel < 0) { state.sel = pos; sfx(660); render(); return; }
        if (state.sel === pos) { state.sel = -1; render(); return; }
        const a = state.sel;
        [state.order[a], state.order[pos]] = [state.order[pos], state.order[a]];
        state.sel = -1;
        state.moves++;
        sfx(880);
        if (state.order.every((v, i) => v === i)) {
            state.done = true;
            $('pzt').textContent = PUZZLE.winTitle;
            setMsg(PUZZLE.winText);
            burst(new THREE.Vector3(0, 9, 0), 40, 3.5, 1.6);
            document.dispatchEvent(new CustomEvent('puzzle-win', { detail: { url: state.url } }));
            sfx(1175);
        }
        render();
    }

    function shuffle() {
        do {
            state.order = [...Array(N * N).keys()].sort(() => Math.random() - .5);
        } while (state.order.every((v, i) => v === i));
        state.sel = -1;
        state.moves = 0;
        state.done = false;
        $('pzt').textContent = PUZZLE.title;
        setMsg(PUZZLE.hint);
        render();
    }
    $('pzs').onclick = shuffle;

    // Giữ nút để xem ảnh gốc
    const peek = on => grid.classList.toggle('peek', on);
    const pv = $('pzv');
    pv.addEventListener('pointerdown', () => peek(true));
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => pv.addEventListener(ev, () => peek(false)));

    function openPuzzle() {
        pz.classList.add('on');
        if (state.ready) return;
        $('pzt').textContent = PUZZLE.title;
        setMsg('Đang tải ảnh...');
        const im = new Image();
        im.onload = () => {
            // cắt ảnh thành hình vuông ở giữa
            const S = 720, c = document.createElement('canvas');
            c.width = c.height = S;
            const s = Math.max(S / im.width, S / im.height);
            c.getContext('2d').drawImage(im, (S - im.width * s) / 2, (S - im.height * s) / 2, im.width * s, im.height * s);
            state.url = c.toDataURL('image/jpeg', .92);
            grid.style.setProperty('--pz', `url(${state.url})`);
            state.ready = true;
            shuffle();
        };
        im.onerror = () => setMsg('Không tìm thấy ảnh ' + PUZZLE.src + ' 😢');
        im.src = PUZZLE.src;
    }
    pgb.onclick = openPuzzle;

    /* ---------- PHÁO HOA VIẾT TÊN ---------- */
    const NP = NAME_FW.points;
    const pool = [];
    for (let k = 0; k < 2; k++) {
        const g = new THREE.BufferGeometry();
        const pos = new Float32Array(NP * 3);
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pts = new THREE.Points(g, new THREE.PointsMaterial({
            size: mobile ? NAME_FW.size * .75 : NAME_FW.size,
            map: GT, transparent: true, blending: THREE.AdditiveBlending,
            depthWrite: false, opacity: 0, fog: false
        }));
        pts.frustumCulled = false;
        scene.add(pts);
        pool.push({
            pts, pos, off: new Float32Array(NP * 3), tg: new Float32Array(NP * 2),
            t: 0, on: false, boom: false, c: new THREE.Vector3(), r: new THREE.Vector3()
        });
    }

    const cache = {};
    function namePoints(txt) {
        if (cache[txt]) return cache[txt];
        const c = document.createElement('canvas');
        c.width = 640; c.height = 160;
        const g = c.getContext('2d');
        g.fillStyle = '#fff';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        let fs = 110;
        g.font = `bold ${fs}px Georgia, serif`;
        while (g.measureText(txt).width > 600 && fs > 30) { fs -= 6; g.font = `bold ${fs}px Georgia, serif`; }
        g.fillText(txt, 320, 80);
        const d = g.getImageData(0, 0, 640, 160).data, pts = [];
        for (let y = 0; y < 160; y += 4)
            for (let x = 0; x < 640; x += 4)
                if (d[(y * 640 + x) * 4 + 3] > 128) pts.push([x - 320, 80 - y]);
        return (cache[txt] = pts);
    }

    const tmpV = new THREE.Vector3();
    function nameFirework(label, opts) {
        const f = pool.find(f => !f.on);
        if (!f) return;
        if (!label) {
            const w = MEMBERS[Math.floor(Math.random() * MEMBERS.length)].name.split(' ');
            label = w.slice(-2).join(' ');
        }
        const P = namePoints(label);
        if (!P.length) return;

        let mn = 1e9, mx = -1e9;
        P.forEach(p => { mn = Math.min(mn, p[0]); mx = Math.max(mx, p[0]); });
        const W = mobile ? NAME_FW.width * .62 : NAME_FW.width;
        const sc = W / Math.max(120, mx - mn);

        for (let i = 0; i < NP; i++) {
            const p = P.length > NP ? P[Math.floor(Math.random() * P.length)] : P[i % P.length];
            f.tg[i * 2] = (p[0] + R.randFloatSpread(2)) * sc;
            f.tg[i * 2 + 1] = (p[1] + R.randFloatSpread(2)) * sc;
            const a = Math.random() * 6.2832, z = Math.random() * 2 - 1, s = Math.sqrt(1 - z * z), len = 6 + Math.random() * 6;
            f.off[i * 3] = s * Math.cos(a) * len;
            f.off[i * 3 + 1] = z * len;
            f.off[i * 3 + 2] = s * Math.sin(a) * len;
        }

        if (NAME_FW.faceBoard && !(opts && opts.faceCamera)) {
            // chữ nằm phía sau cây, mặt chữ quay về phía bảng (nhìn từ bảng sẽ đọc đúng)
            f.r.set(1, 0, 0);
            const side = Math.random() < .5 ? -1 : 1;
            const ox = NAME_FW.x * (mobile ? .35 : 1);
            f.c.set(side * ox + R.randFloatSpread(2), NAME_FW.y + R.randFloatSpread(2), NAME_FW.z);
        } else {
            // chữ quay mặt về phía camera lúc bắn
            const d = tmpV.set(cam.position.x, 0, cam.position.z).normalize();
            const lateral = R.randFloatSpread(8);
            f.r.crossVectors(Y, d).normalize();
            f.c.set(-d.x * 20 + f.r.x * lateral, 13 + Math.random() * 3, -d.z * 20 + f.r.z * lateral);
        }

        f.pts.material.color.setHSL([.08, .95, .55, .13, .0][Math.floor(Math.random() * 5)], 1, .65);
        f.pts.material.opacity = 1;
        f.t = 0;
        f.boom = false;
        f.on = true;
    }

    function updateNames(dt) {
        const RISE = .9, BOOM = 1.4, HOLD = 3.6, END = 4.8;
        pool.forEach(f => {
            if (!f.on) return;
            f.t += dt;
            const t = f.t, p = f.pos;

            if (t < RISE) {
                const k = t / RISE, y = 1 + (f.c.y - 1) * k * (2 - k);
                for (let i = 0; i < NP; i++) {
                    p[i * 3] = f.c.x + R.randFloatSpread(.2);
                    p[i * 3 + 1] = y + R.randFloatSpread(.2);
                    p[i * 3 + 2] = f.c.z + R.randFloatSpread(.2);
                }
            } else {
                if (!f.boom) { f.boom = true; sfx(1047); }
                const e0 = Math.min(1, (t - RISE) / BOOM), e = e0 * e0 * (3 - 2 * e0);
                const fall = t > HOLD ? (t - HOLD) : 0, drop = fall * fall * 1.6;
                for (let i = 0; i < NP; i++) {
                    const tx = f.tg[i * 2], ty = f.tg[i * 2 + 1];
                    p[i * 3] = f.c.x + f.off[i * 3] * (1 - e) + f.r.x * tx * e;
                    p[i * 3 + 1] = f.c.y + f.off[i * 3 + 1] * (1 - e) + ty * e - drop;
                    p[i * 3 + 2] = f.c.z + f.off[i * 3 + 2] * (1 - e) + f.r.z * tx * e;
                }
                const fade = t > HOLD ? Math.max(0, 1 - (t - HOLD) / (END - HOLD)) : 1;
                f.pts.material.opacity = fade * (.88 + .12 * Math.sin(t * 14));
            }
            f.pts.geometry.attributes.position.needsUpdate = true;
            if (t > END) { f.on = false; f.pts.material.opacity = 0; }
        });
    }

    let nextName = 1e9;

    return {
        // gọi khi bấm "Bước vào"
        start(T) { nextName = T + NAME_FW.firstDelay; },
        // gọi mỗi khung hình
        update(dt, T, started) {
            updateNames(dt);
            if (started && T > nextName) {
                nameFirework();
                nextName = T + NAME_FW.gapMin + Math.random() * NAME_FW.gapRand;
            }
        },
        // bắn thử một tên: EX.nameFirework('Khánh Nhi')
        nameFirework,
        // hiện / ẩn nút "Chơi ghép ảnh" trong thiệp
        showPuzzleButton(on) { pgb.classList.toggle('show', !!on); }
    };
}