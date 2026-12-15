import { useEffect } from 'react';
import { initChristmasWorld } from './scene.js';

export default function App() {
  useEffect(() => {
    initChristmasWorld();
  }, []);

  return (
    <>
      <canvas id="w"></canvas>
      <div id="intro"><canvas id="sn"></canvas><div className="halo"></div><h1 id="wt"></h1><p id="ws"></p><button id="enter">Bước vào Xứ Sở Giáng Sinh ✨</button></div>
      <div id="ui"><button id="bm" data-tip="Bật / tắt nhạc">♪</button><input id="vol" type="range" min="0" max="1" step=".05" defaultValue=".6" aria-label="Âm lượng" /><button id="br" data-tip="Đặt lại góc nhìn">⟲</button><button id="bf" data-tip="Toàn màn hình">⛶</button><button id="bl" data-tip="Mở thư">✉</button></div>
      <div id="hint">Kéo để nhìn quanh · chạm vào hộp quà hoặc ảnh đang bay</div>
      <div id="gm" className="modal"><div className="paper"><button className="x" data-c="">×</button><div className="orn">✦ ❄ ✦</div><h2 id="gt"></h2><p id="gb"></p></div></div>
      <div id="lm" className="modal"><div className="paper"><button className="x" data-c="">×</button><div className="orn">❄ 🎄 ❄</div><h2 id="lt"></h2><p id="lw"></p><p><i>Mong Giáng Sinh của bạn tràn ngập hơi ấm, hạnh phúc và những khoảnh khắc nhỏ xinh đẹp.</i></p><p id="ls"></p><div className="orn">✦ ✦ ✦</div></div></div>
      <div id="pv" className="modal"><div id="pcard"><button className="x" data-c="">×</button><img id="pi" alt="" /><div id="pc"></div><div id="pdots"></div></div></div>
      <div id="pwm" className="modal"><div className="paper pw"><button className="x" data-c="">×</button><div className="orn">🔒 ❄ 🔒</div><h2>Dành riêng cho Khánh Nhi</h2><p>Nhập mật khẩu để mở thư nhé</p><input id="pwi" type="password" inputMode="numeric" maxLength={8} autoComplete="off" placeholder="••••" /><button id="pwb">Mở thư 💌</button><p id="pwe"></p></div></div>
      <div id="nogl" className="modal"><div className="paper"><h2>Cần có WebGL</h2><p>Thế giới 3D này cần WebGL. Hãy thử trình duyệt hoặc thiết bị khác.</p></div></div>
    </>
  );
}
