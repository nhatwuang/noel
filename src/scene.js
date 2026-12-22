import { createEffects } from './effects.js';
import { createExtras } from './extras.js';
import { createInteract } from './interact.js';
// Three.js scene and interactions. Personal content is configured in CFG and PHOTOS below.
export function initChristmasWorld() {
/* ===== CONFIG: edit all personal content here ===== */
const CFG={recipientName:"Những người Đặc Biệt",senderName:"Quang sẽ sáu múi ",
 welcomeTitle:"Chào mừng đến Xứ Sở Giáng Sinh",welcomeSubtitle:"Một thế giới phép màu nhỏ, được tạo ra dành riêng cho bạn.",
 christmasWish:"Chúc bạn một đêm tràn ngập ánh đèn, tiếng cười và mọi điều khiến bạn mỉm cười.",
 personalMessage:"Có những điều mình chưa bao giờ tìm được lúc thích hợp để nói: cảm ơn bạn vì đã là chính bạn, và vì từng ngày bạn đã làm cho tươi sáng hơn.",
 surpriseMessage:"Hãy nhìn lên: Ông già Noel đang mang những kỷ niệm của bạn bay khắp bầu trời đêm nay. Chạm vào bất kỳ bức ảnh nào để xem gần hơn.",
musicEnabled:true,
maxAttached:36,
dropBatch:60,
dropEverySec:30,
dropInterval:0.25,
totalPhotos:72};
/* src: path such as "images/memories/01.jpg"; null = placeholder */
const PHOTOS = [
 {id:1,src:import.meta.env.BASE_URL+"images/01.jpg",caption:"Our first trip",floatingSpeed:.12,scale:1,attachToTree:true},
 {id:2,src:import.meta.env.BASE_URL+"images/02.jpg",caption:"Sunday coffee",floatingSpeed:.09,scale:1,attachToTree:true},
 {id:3,src:import.meta.env.BASE_URL+"images/03.jpg",caption:"That summer night",floatingSpeed:.14,scale:1.1,attachToTree:true},
 {id:4,src:import.meta.env.BASE_URL+"images/04.jpg",caption:"Laughing together",floatingSpeed:.1,scale:.9,attachToTree:true},
 {id:5,src:import.meta.env.BASE_URL+"images/05.jpg",caption:"A quiet walk",floatingSpeed:.08,scale:1,attachToTree:true},
 {id:6,src:import.meta.env.BASE_URL+"images/06.jpg",caption:"Birthday cake",floatingSpeed:.13,scale:1,attachToTree:true},
 {id:7,src:import.meta.env.BASE_URL+"images/07.jpg",caption:"Golden hour",floatingSpeed:.11,scale:1.05,attachToTree:true},
 {id:8,src:import.meta.env.BASE_URL+"images/08.jpg",caption:"Home",floatingSpeed:.07,scale:1,attachToTree:true},
 {id:9,src:import.meta.env.BASE_URL+"images/09.jpg",caption:"A little snow",floatingSpeed:.1,scale:1,attachToTree:true},
 {id:10,src:import.meta.env.BASE_URL+"images/10.jpg",caption:"Sunset",floatingSpeed:.09,scale:1.1,attachToTree:true},
 {id:11,src:import.meta.env.BASE_URL+"images/11.jpg",caption:"Winter wonderland",floatingSpeed:.12,scale:1,attachToTree:true},
 {id:12,src:import.meta.env.BASE_URL+"images/12.jpg",caption:"Our first trip",floatingSpeed:.12,scale:1,attachToTree:true},
 {id:13,src:import.meta.env.BASE_URL+"images/13.jpg",caption:"Sunday coffee",floatingSpeed:.09,scale:1,attachToTree:true},
 {id:14,src:import.meta.env.BASE_URL+"images/14.jpg",caption:"That summer night",floatingSpeed:.14,scale:1.1,attachToTree:true},
 {id:15,src:import.meta.env.BASE_URL+"images/15.jpg",caption:"Laughing together",floatingSpeed:.1,scale:.9,attachToTree:true},
 {id:16,src:import.meta.env.BASE_URL+"images/16.jpg",caption:"A quiet walk",floatingSpeed:.08,scale:1,attachToTree:true},
 {id:17,src:import.meta.env.BASE_URL+"images/17.jpg",caption:"Birthday cake",floatingSpeed:.13,scale:1,attachToTree:true},
 {id:18,src:import.meta.env.BASE_URL+"images/18.jpg",caption:"Golden hour",floatingSpeed:.11,scale:1.05,attachToTree:true},
 {id:19,src:import.meta.env.BASE_URL+"images/19.jpg",caption:"Home",floatingSpeed:.07,scale:1,attachToTree:true},
 {id:20,src:import.meta.env.BASE_URL+"images/20.jpg",caption:"A little snow",floatingSpeed:.1,scale:1,attachToTree:true},
 {id:21,src:import.meta.env.BASE_URL+"images/21.jpg",caption:"Sunset",floatingSpeed:.09,scale:1.1,attachToTree:true},
 {id:22,src:import.meta.env.BASE_URL+"images/22.jpg",caption:"Winter wonderland",floatingSpeed:.12,scale:1,attachToTree:true}, 
 {id:23,src:import.meta.env.BASE_URL+"images/23.jpg",caption:"Our first trip",floatingSpeed:.12,scale:1,attachToTree:true},
 {id:24,src:import.meta.env.BASE_URL+"images/24.jpg",caption:"Sunday coffee",floatingSpeed:.09,scale:1,attachToTree:true},
 {id:25,src:import.meta.env.BASE_URL+"images/25.jpg",caption:"That summer night",floatingSpeed:.14,scale:1.1,attachToTree:true},
 {id:26,src:import.meta.env.BASE_URL+"images/26.jpg",caption:"Laughing together",floatingSpeed:.1,scale:.9,attachToTree:true},
 {id:27,src:import.meta.env.BASE_URL+"images/27.jpg",caption:"A quiet walk",floatingSpeed:.08,scale:1,attachToTree:true},
 {id:28,src:import.meta.env.BASE_URL+"images/28.jpg",caption:"Birthday cake",floatingSpeed:.13,scale:1,attachToTree:true},
 {id:29,src:import.meta.env.BASE_URL+"images/29.jpg",caption:"Golden hour",floatingSpeed:.11,scale:1.05,attachToTree:true},
 {id:30,src:import.meta.env.BASE_URL+"images/30.jpg",caption:"Home",floatingSpeed:.07,scale:1,attachToTree:true},
 {id:31,src:import.meta.env.BASE_URL+"images/31.jpg",caption:"A little snow",floatingSpeed:.1,scale:1,attachToTree:true},
 {id:32,src:import.meta.env.BASE_URL+"images/32.jpg",caption:"Sunset",floatingSpeed:.09,scale:1.1,attachToTree:true},
 {id:33,src:import.meta.env.BASE_URL+"images/33.jpg",caption:"Winter wonderland",floatingSpeed:.12,scale:1,attachToTree:true}, 
 {id:34,src:import.meta.env.BASE_URL+"images/34.jpg",caption:"Our first trip",floatingSpeed:.12,scale:1,attachToTree:true},
 {id:35,src:import.meta.env.BASE_URL+"images/35.jpg",caption:"Sunday coffee",floatingSpeed:.09,scale:1,attachToTree:true},
 {id:36,src:import.meta.env.BASE_URL+"images/36.jpg",caption:"That summer night",floatingSpeed:.14,scale:1.1,attachToTree:true}, 
]

const MEMBERS = [
  { name: 'Lê Thị Hiền Anh', wish: 'Chúc bạn một mùa Giáng Sinh an lành, hạnh phúc và luôn tràn ngập tiếng cười!' },
  { name: 'Nguyễn Tú Anh', wish: 'Chúc bạn luôn vui vẻ, xinh đẹp và gặp thật nhiều điều may mắn!' },
  { name: 'Hoàng Thị Diệu Ánh', wish: 'Mong rằng mùa Giáng Sinh này sẽ mang đến cho bạn thật nhiều niềm vui!' },
  { name: 'Nguyễn Thị Kim Chi', wish: 'Chúc bạn một mùa Noel ấm áp, bình an và hạnh phúc!' },
  { name: 'Ngô Thị Ngọc Duyên', wish: 'Chúc bạn luôn rạng rỡ, tự tin và đạt được những điều mình mong muốn!' },
  { name: 'Nguyễn Thị Anh Đào', wish: 'Mong mọi điều tốt đẹp sẽ đến với bạn trong mùa Giáng Sinh này!' },
  { name: 'Trần Thanh Hà', wish: 'Chúc bạn luôn mạnh khỏe, bình an và có một mùa Noel đáng nhớ!' },
  { name: 'Nguyễn Thị Thúy Hải', wish: 'Chúc bạn luôn giữ nụ cười và tìm thấy niềm vui trong những điều giản dị!' },
  { name: 'Lê Thúy Hiền', wish: 'Chúc bạn có một mùa Giáng Sinh thật ấm áp bên những người thân yêu!' },
  { name: 'Cao Thị Thanh Huyền', wish: 'Chúc bạn luôn gặp may mắn và có thật nhiều khoảnh khắc tuyệt vời!' },
  { name: "Nay H' Iêng", wish: 'Chúc bạn một mùa Noel an lành, hạnh phúc và ngập tràn yêu thương!' },
  { name: 'Hồ Thị Ngọc Khánh', wish: 'Mong những điều ước đẹp nhất của bạn sẽ trở thành hiện thực!' },
  { name: 'Đặng Thị Hoa Lê', wish: 'Chúc bạn luôn vui vẻ, bình an và thành công trên con đường phía trước!' },
  { name: 'Trương Khánh Linh', wish: 'Chúc bạn một mùa Giáng Sinh lung linh và đầy ắp niềm vui!' },
  { name: 'Nguyễn Hiền Lương', wish: 'Chúc bạn luôn hạnh phúc và có thật nhiều kỷ niệm đẹp!' },
  { name: 'Nguyễn Thị Huyền My', wish: 'Mong Giáng Sinh mang đến cho bạn sự bình yên và những bất ngờ thú vị!' },
  { name: 'Nguyễn Thị Mi Na', wish: 'Chúc bạn luôn tươi trẻ, rạng rỡ và gặp nhiều điều tốt lành!' },
  { name: 'Nguyễn Lê Bảo Ngọc', wish: 'Chúc bạn một mùa Noel ngọt ngào, ấm áp và đáng nhớ!' },
  { name: 'Lê Phương Nhi', wish: 'Chúc bạn luôn được yêu thương và có một mùa Giáng Sinh tuyệt vời!' },
  { name: 'Phạm Nguyễn Khánh Nhi', wish: 'Chúc bạn thật nhiều niềm vui, sức khỏe và những điều bất ngờ dễ thương!' },
  { name: 'Nguyễn Hoài Phương', wish: 'Chúc bạn luôn bình an, hạnh phúc và thành công!' },
  { name: 'Hoàng Thị Tâm', wish: 'Mong mùa Giáng Sinh này sẽ đem đến cho bạn thật nhiều tiếng cười!' },
  { name: 'Lê Thu Thảo', wish: 'Chúc bạn một mùa Noel ấm áp, ngập tràn yêu thương!' },
  { name: 'Nguyễn Thị Phương Thảo', wish: 'Chúc bạn luôn mạnh mẽ, tự tin và tỏa sáng theo cách riêng!' },
  { name: 'Đinh Vũ Anh Thủy', wish: 'Chúc bạn có một mùa Giáng Sinh bình yên và thật nhiều hạnh phúc!' },
  { name: 'Ngô Thị Minh Thư', wish: 'Chúc bạn luôn vui vẻ và có thêm nhiều trải nghiệm tuyệt vời!' },
  { name: 'Lương Hồng Tiên', wish: 'Mong mọi điều ước của bạn đều được ông già Noel lắng nghe!' },
  { name: 'Nguyễn Thị Cẩm Tiên', wish: 'Chúc bạn một mùa Giáng Sinh an lành và tràn đầy năng lượng!' },
  { name: 'Ngô Hồ Huyền Trang', wish: 'Chúc bạn luôn xinh đẹp, hạnh phúc và gặp nhiều may mắn!' },
  { name: 'Đặng Thị Trâm', wish: 'Chúc bạn có một mùa Noel thật vui vẻ bên những người yêu thương!' },
  { name: 'Nguyễn Lê Bảo Trâm', wish: 'Mong mỗi ngày của bạn đều có những điều nhỏ bé khiến bạn mỉm cười!' },
  { name: 'Nguyễn Thị Ngọc Trâm', wish: 'Chúc bạn luôn bình an và nhận được thật nhiều yêu thương!' },
  { name: 'Trần Thị Cẩm Tú', wish: 'Chúc bạn một mùa Giáng Sinh lung linh, hạnh phúc và đáng nhớ!' },
  { name: 'Lê Thị Uyên', wish: 'Chúc bạn luôn vui vẻ, may mắn và thành công trong mọi dự định!' },
  { name: 'Trần Thục Uyên', wish: 'Chúc bạn một mùa Noel ấm áp và thật nhiều khoảnh khắc đẹp!' },
  { name: 'Nguyễn Lê Thảo Vy', wish: 'Chúc bạn luôn rạng rỡ, hạnh phúc và có một Giáng Sinh tuyệt vời!' }
];

/* ================================================== */
const $=id=>document.getElementById(id);
$('wt').textContent=CFG.welcomeTitle;$('ws').textContent=CFG.welcomeSubtitle;
$('lt').textContent="Merry Christmas, "+CFG.recipientName+"!";$('lw').textContent=CFG.christmasWish;$('ls').textContent="With love, "+CFG.senderName;
/* intro snow */
(()=>{const c=$('sn'),g=c.getContext('2d');let W,H;const f=[];const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
 for(let i=0;i<90;i++)f.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.4+.6,v:Math.random()*.8+.3,p:Math.random()*9});
 (function l(){if(!$('sn'))return;g.clearRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.8)';f.forEach(s=>{s.y+=s.v;s.x+=Math.sin(s.p+=.01)*.4;if(s.y>H){s.y=-5;s.x=Math.random()*W}g.beginPath();g.arc(s.x,s.y,s.r,0,6.3);g.fill()});requestAnimationFrame(l)})()})();

const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<700;
let renderer;try{renderer=new THREE.WebGLRenderer({canvas:$('w'),antialias:!mobile,powerPreference:'high-performance'})}catch(e){$('nogl').classList.add('on');throw e}
renderer.setPixelRatio(mobile?Math.min(devicePixelRatio,2):Math.min(Math.max(devicePixelRatio,2),2.5));renderer.shadowMap.enabled=!mobile;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.setSize(innerWidth,innerHeight);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x070f2c);scene.fog=new THREE.FogExp2(0x0b1740,.011);
const cam=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,400);
const HOME={p:new THREE.Vector3(...(mobile?[0,19,34]:[7,15,26])),t:new THREE.Vector3(0,4.5,0)};
cam.position.copy(HOME.p);
const ctl=new THREE.OrbitControls(cam,renderer.domElement);ctl.target.copy(HOME.t);ctl.enableDamping=true;ctl.dampingFactor=.06;ctl.enablePan=false;
ctl.minDistance=11;ctl.maxDistance=44;ctl.maxPolarAngle=1.42;ctl.minPolarAngle=.35;ctl.autoRotate=true;ctl.autoRotateSpeed=.35;
let idle=0;ctl.addEventListener('start',()=>{ctl.autoRotate=false;idle=0;goal=null});
let composer=null,bloom=null;
if(!mobile&&THREE.EffectComposer&&THREE.UnrealBloomPass){composer=new THREE.EffectComposer(renderer);composer.addPass(new THREE.RenderPass(scene,cam));bloom=new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.32,.5,.82);composer.addPass(bloom)}
const R=THREE.MathUtils,Y=new THREE.Vector3(0,1,0);
const rdir=v=>{const a=Math.random()*6.2832,z=Math.random()*2-1,s=Math.sqrt(1-z*z);return v.set(s*Math.cos(a),z,s*Math.sin(a))};
const amb=new THREE.AmbientLight(0x5f78c0,.6);scene.add(amb);
const moonL=new THREE.DirectionalLight(0xb4c8ff,.5);moonL.position.set(-30,40,-20);moonL.castShadow=!mobile;{const sc=moonL.shadow.camera;sc.left=sc.bottom=-38;sc.right=sc.top=38;sc.near=10;sc.far=120;moonL.shadow.mapSize.set(2048,2048);moonL.shadow.bias=-.0006;moonL.shadow.normalBias=.06}scene.add(moonL);
const treeL=new THREE.PointLight(0xffc96b,1.5,40);treeL.position.set(0,5.5,0);scene.add(treeL);
const GT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const glow=(col,s,op=1)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:GT,color:col,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:op,fog:false}));m.scale.set(s,s,1);return m};
const mat=(c,e=0,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r,emissive:c,emissiveIntensity:e});
const ems=(c,e)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:e,roughness:.5});

const gh=(x,z)=>R.smoothstep(Math.hypot(x,z),22,40)*(1.2*Math.sin(x*.18)*Math.cos(z*.15)+.8);
const cvTex=(w,h,fn,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(rep)t.repeat.set(rep[0],rep[1]);return t};
const noiseTex=(rep,sz=32)=>cvTex(sz,sz,(g,w,h)=>{const d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=90+Math.random()*165;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)},rep);
const woodTex=cvTex(256,256,(g,w,h)=>{for(let y=0;y<8;y++){const b=150+Math.random()*60;g.fillStyle='rgb('+b+','+(b-25)+','+(b-55)+')';g.fillRect(0,y*32,w,32);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,y*32,w,3);for(let i=0;i<40;i++){g.fillStyle='rgba(60,30,10,.12)';g.fillRect(Math.random()*w,y*32+Math.random()*30,20+Math.random()*60,1)}}},[1,1]);
/* sky */
{const p=[];for(let i=0;i<(mobile?900:2200);i++){const v=rdir(new THREE.Vector3()).multiplyScalar(180);if(v.y<0)v.y*=-.3;p.push(v.x,v.y+8,v.z)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));window.stars=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.5,sizeAttenuation:false,fog:false,transparent:true,map:GT,depthWrite:false}));scene.add(stars)}
const moon=new THREE.Mesh(new THREE.SphereGeometry(6,32,32),new THREE.MeshBasicMaterial({color:0xfff6d8,fog:false,map:cvTex(512,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.fillStyle='rgba(120,110,90,'+(.08+Math.random()*.14)+')';g.beginPath();g.arc(Math.random()*w,Math.random()*h,4+Math.random()*26,0,6.3);g.fill()}})}));moon.position.set(-70,55,-110);moon.add(glow(0xffeeb0,45,.3));scene.add(moon);

/* ground */
{const g=new THREE.PlaneGeometry(140,140,160,160);g.rotateX(-Math.PI/2);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z),k=R.smoothstep(r,22,40);p.setY(i,k*(1.2*Math.sin(x*.18)*Math.cos(z*.15)+.8))}
 g.computeVertexNormals();scene.add(new THREE.Mesh(g,Object.assign(mat(0x9fb2d8,.03,1),{bumpMap:noiseTex([10,10]),bumpScale:.4})))}
{const p=[];for(let i=0;i<200;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*21;p.push(r*Math.cos(a),.1,r*Math.sin(a))}const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));window.glit=new THREE.Points(gg,new THREE.PointsMaterial({color:0xcfe0ff,size:.12,map:GT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(glit)}
const trackPts=[];const TA=26,TB=21;for(let i=0;i<96;i++){const a=i/96*6.2832;trackPts.push(new THREE.Vector3(TA*Math.cos(a),.12,TB*Math.sin(a)))}
{const ell=d=>{const q=[];for(let i=0;i<120;i++){const a=i/120*6.2832;q.push(new THREE.Vector3((TA+d)*Math.cos(a),0,(TB+d)*Math.sin(a)))}return new THREE.CatmullRomCurve3(q,true)};
 const bed=new THREE.Mesh(new THREE.TubeGeometry(ell(0),240,1,10,true),mat(0x6d7790,.02,1));bed.scale.y=.12;bed.position.y=.02;scene.add(bed);
 const rm=new THREE.MeshStandardMaterial({color:0xb8c0cc,metalness:.9,roughness:.25});
 [-.5,.5].forEach(d=>{const r=new THREE.Mesh(new THREE.TubeGeometry(ell(d),360,.06,6,true),rm);r.position.y=.2;scene.add(r)});
 const NS=170,SI=new THREE.InstancedMesh(new THREE.BoxGeometry(.2,.08,1.5),mat(0x5a3a22),NS),dm=new THREE.Object3D();
 for(let i=0;i<NS;i++){const a=i/NS*6.2832;dm.position.set(TA*Math.cos(a),.12,TB*Math.sin(a));dm.rotation.y=Math.atan2(TB*Math.cos(a),TA*Math.sin(a));dm.updateMatrix();SI.setMatrixAt(i,dm.matrix)}scene.add(SI)}
{const p=new THREE.Mesh(new THREE.PlaneGeometry(3.2,18),mat(0xbccbe8,.05));p.rotation.x=-Math.PI/2;p.position.set(0,.05,13);scene.add(p)}

/* tree */
const tree=new THREE.Group();scene.add(tree);const TH=10,TRAD=3.9;
const treeR=y=>Math.max(.12,TRAD*(1-(y-1.3)/(TH-1.6))*.9);
{const tr=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,1.8,12),mat(0x4a2e1a));tr.position.y=.9;tree.add(tr)}
for(let i=0;i<7;i++){const r=TRAD*(1-i*.13),h=3,y=1.5+i*1.15;
 const cg=new THREE.ConeGeometry(r,h,72,10);{const p=cg.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),yy=p.getY(k),t=(h/2-yy)/h,a=Math.atan2(z,x),f=1+t*(.1*Math.sin(a*16+i)+.07*Math.sin(a*7+yy*4));p.setXYZ(k,x*f,yy-t*t*.35*Math.abs(Math.sin(a*8+i)),z*f)}cg.computeVertexNormals()}const c=new THREE.Mesh(cg,Object.assign(mat(i%2?0x15602f:0x0f4a25,.05),{bumpMap:noiseTex([5,2]),bumpScale:.8}));c.position.y=y+h/2;tree.add(c);
 const s=new THREE.Mesh(new THREE.ConeGeometry(r*.97,.5,28,1,true),mat(0xcfd9ee,.02));s.position.y=y+.32;s.scale.set(1,1,1);tree.add(s)}
{const pts=[];for(let i=0;i<=140;i++){const t=i/140,y=1.9+t*7.2,a=t*6.2832*7;pts.push(new THREE.Vector3((treeR(y)+.12)*Math.cos(a),y,(treeR(y)+.12)*Math.sin(a)))}
 tree.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),420,.045,5,false),ems(0xf6c85f,.5)))}
const NL=mobile?90:160,LI=new THREE.InstancedMesh(new THREE.SphereGeometry(.09,12,12),new THREE.MeshBasicMaterial(),NL);const lcol=[0xff3b3b,0xffd24a,0x4aa8ff,0xff7ad9,0x6dff9a],lpos=[],lph=[],D=new THREE.Object3D();
for(let i=0;i<NL;i++){const y=1.8+Math.random()*7.4,a=Math.random()*6.28,r=treeR(y)+.1;lpos.push([r*Math.cos(a),y,r*Math.sin(a)]);lph.push(Math.random()*9);LI.setColorAt(i,new THREE.Color(lcol[i%5]).multiplyScalar(1.4))}
tree.add(LI);
{const oc=[0xc0242b,0xf0c040,0xd8dde6],n=46,OI=new THREE.InstancedMesh(new THREE.SphereGeometry(.2,28,28),new THREE.MeshStandardMaterial({metalness:.8,roughness:.2}),n);
 for(let i=0;i<n;i++){const y=1.7+Math.random()*6.8,a=Math.random()*6.28,r=treeR(y)+.14;D.position.set(r*Math.cos(a),y,r*Math.sin(a));D.updateMatrix();OI.setMatrixAt(i,D.matrix);OI.setColorAt(i,new THREE.Color(oc[i%3]))}tree.add(OI);
 for(let i=0;i<12;i++){const y=2+Math.random()*6,a=Math.random()*6.28,r=treeR(y)+.15,b=new THREE.Mesh(new THREE.TorusKnotGeometry(.1,.035,24,6),mat(0xd62b2b,.3));b.position.set(r*Math.cos(a),y,r*Math.sin(a));tree.add(b)}}
const star=new THREE.Mesh((()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.32:.8,a=i/10*6.2832+1.5708;i?s.lineTo(r*Math.cos(a),r*Math.sin(a)):s.moveTo(r*Math.cos(a),r*Math.sin(a))}s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:.25,bevelEnabled:true,bevelThickness:.08,bevelSize:.06,bevelSegments:3});g.translate(0,0,-.125);return g})(),new THREE.MeshBasicMaterial({color:0xffe08a}));star.position.y=TH+.5;star.add(glow(0xffd75e,5,.6));tree.add(star);

/* gifts */
const gifts=[];[{t:"Christmas Wishes",b:()=>CFG.christmasWish,c:0xc0242b,p:[2.9,0,2.3]},{t:"A Little Message",b:()=>CFG.personalMessage,c:0x2a6fdb,p:[-3,0,2.7]},{t:"A Special Surprise",b:()=>CFG.surpriseMessage,c:0xf0c040,p:[.4,0,4.3]}].forEach((d,i)=>{
 const g=new THREE.Group();g.position.set(...d.p);g.rotation.y=i*1.3;
 const bx=new THREE.Mesh(new THREE.BoxGeometry(1.2,.95,1.2),mat(d.c,.12,.4));bx.position.y=.47;g.add(bx);
 const rb=new THREE.Mesh(new THREE.BoxGeometry(1.22,.97,.18),ems(0xfff2c0,.4));rb.position.y=.47;g.add(rb);
 const rb2=rb.clone();rb2.rotation.y=Math.PI/2;g.add(rb2);
 const lid=new THREE.Group();lid.position.set(-.65,.95,0);const lm=new THREE.Mesh(new THREE.BoxGeometry(1.3,.2,1.3),mat(d.c,.12,.4));lm.position.set(.65,.1,0);lid.add(lm);
 const bw=new THREE.Mesh(new THREE.TorusKnotGeometry(.16,.05,32,6),ems(0xfff2c0,.4));bw.position.set(.65,.35,0);lid.add(bw);g.add(lid);
 const gl=glow(0xffd98a,3.4,0);gl.position.y=1;g.add(gl);g.userData={gift:d,lid,gl,open:0,hov:false};scene.add(g);gifts.push(g)});

/* houses, smoke */
const houses=[];
function house(x,z,ry,col,s=1,lit=true){const g=new THREE.Group();g.position.set(x,gh(x,z),z);g.rotation.y=ry;g.scale.setScalar(s);
 const w=new THREE.Mesh(new THREE.BoxGeometry(3.2,2.4,2.8),Object.assign(mat(col),{map:woodTex}));w.position.y=1.2;g.add(w);
 const r=new THREE.Mesh(new THREE.ConeGeometry(2.9,1.7,4),mat(0xcfd9ee,.02));r.rotation.y=Math.PI/4;r.position.y=3.25;g.add(r);
 const ch=new THREE.Mesh(new THREE.BoxGeometry(.45,1.1,.45),mat(0x7a3b2a));ch.position.set(.9,3.3,0);g.add(ch);
 const cap=new THREE.Mesh(new THREE.BoxGeometry(.55,.18,.55),mat(0xffffff));cap.position.set(.9,3.9,0);g.add(cap);
 [-.8,.8].forEach(wx=>{const fr=new THREE.Mesh(new THREE.BoxGeometry(.8,.9,.08),mat(0xf4f8ff));fr.position.set(wx,1.45,1.4);g.add(fr);
  const wi=new THREE.Mesh(new THREE.PlaneGeometry(.62,.72),new THREE.MeshBasicMaterial({color:0xffc35a}));wi.position.set(wx,1.45,1.45);g.add(wi);const gg=glow(0xffb347,2.2,.4);gg.position.set(wx,1.45,1.8);g.add(gg);
  if(lit){const pl=new THREE.PointLight(0xffb347,.5,6);pl.position.set(wx,1.5,2.4);g.add(pl)}});
 const dr=new THREE.Mesh(new THREE.PlaneGeometry(.7,1.2),mat(0x5a3a22));dr.position.set(0,.6,1.41);g.add(dr);
 const wr=new THREE.Mesh(new THREE.TorusGeometry(.2,.06,8,16),mat(0x1d6b3a,.2));wr.position.set(0,1.05,1.45);g.add(wr);
 [-.8,.8].forEach(wx=>{const a=new THREE.Mesh(new THREE.BoxGeometry(.8,.05,.1),mat(0xf4f8ff));a.position.set(wx,1.45,1.46);g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.05,.9,.1),mat(0xf4f8ff));b.position.set(wx,1.45,1.46);g.add(b);const sn=new THREE.Mesh(new THREE.SphereGeometry(.5,16,8),mat(0xdbe4f5,.02));sn.scale.set(.9,.15,.25);sn.position.set(wx,.98,1.5);g.add(sn)});
 [[-1.6,.15,1.2],[1.5,.1,-1.3],[0,.12,1.9]].forEach(([x,y,z],k)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.9,20,12),mat(0xdbe4f5,.02));d.scale.set(1.3-k*.1,.35,.8);d.position.set(x*1.1,y,z);g.add(d)});
 {const ps=new THREE.Mesh(new THREE.BoxGeometry(1.1,.15,.6),mat(0x6b4426));ps.position.set(0,.08,1.75);g.add(ps);for(let k=0;k<5;k++){const ic=new THREE.Mesh(new THREE.ConeGeometry(.04,.3+Math.random()*.25,6),mat(0xdbeeff,.3));ic.rotation.x=Math.PI;ic.position.set(-1.2+k*.6,2.2,1.95);g.add(ic)}}
 scene.add(g);houses.push({ch:new THREE.Vector3(.9,4,0).multiplyScalar(s).applyAxisAngle(Y,ry).add(g.position)})}
[[-11,-4,.5,0x8b5a3c],[11,-3,-.6,0x9a6340],[-14,6,1.1,0x7a4e33],[14,7,-1.1,0x8b5a3c],[-7,-13,.2,0x9a6340],[7,-14,-.2,0x7a4e33],[-18,-2,.9,0x8b5a3c]].forEach(a=>house(...a));
{const N=mobile?12:26,hc=[0x8b5a3c,0x9a6340,0x7a4e33,0x6e5a4a,0x7d4a3a];for(let i=0;i<N;i++){const a=i/N*6.2832+Math.random()*.2,r=33+Math.random()*22,x=r*Math.cos(a),z=r*Math.sin(a);house(x,z,Math.atan2(-x,-z)+R.randFloatSpread(.5),hc[i%5],1.1+Math.random()*.5,false)}}
const smoke=[];houses.forEach(h=>{for(let i=0;i<4;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:GT,color:0xcfd8ea,transparent:true,depthWrite:false,opacity:0}));s.userData={b:h.ch,ph:i/4+Math.random()*.05};scene.add(s);smoke.push(s)}});
function pine(x,z,s){const g=new THREE.Group();g.position.set(x,gh(x,z),z);g.scale.setScalar(s);for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(1.3-i*.32,1.7,8),mat(0x14532d));c.position.y=.9+i*.9;g.add(c)}scene.add(g);return g}
[[-8,9,1],[8.5,10,1.1],[-3,-9,1],[3,-9.5,.9]].forEach(a=>pine(...a));[[-18,14,1.4],[20,15,1.3],[-30,4,1.6],[31,-3,1.5],[-24,-14,1.4],[25,-16,1.5],[0,-30,1.6],[-12,28,1.5],[14,29,1.5]].forEach(a=>pine(...a));
const bells=[];
function bell(x,y,z){const g=new THREE.Group();g.position.set(x,y,z);const b=new THREE.Mesh(new THREE.CylinderGeometry(.08,.2,.3,12),new THREE.MeshStandardMaterial({color:0xf0c040,metalness:.9,roughness:.25,emissive:0x8a6a10,emissiveIntensity:.5}));b.position.y=-.2;g.add(b);const c=new THREE.Mesh(new THREE.SphereGeometry(.05),mat(0xf0c040));c.position.y=-.38;g.add(c);scene.add(g);bells.push(g)}
function lamp(x,z){const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,2.8,6),mat(0x1d1d24));p.position.set(x,1.4,z);scene.add(p);const g=glow(0xffc86a,2.4,.45);g.position.set(x,2.9,z);scene.add(g);const l=new THREE.PointLight(0xffc86a,.7,8);l.position.set(x,2.8,z);scene.add(l);bell(x+.3,2.7,z);bell(x-.3,2.5,z)}
lamp(-2.4,11);lamp(2.4,15);lamp(-2.4,19);
{const g=new THREE.Group();g.position.set(0,0,7.2);const po=new THREE.Mesh(new THREE.BoxGeometry(.15,1.8,.15),mat(0x5a3a22));po.position.set(-1.3,.9,0);g.add(po);const po2=po.clone();po2.position.x=1.3;g.add(po2);
 const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#6b4528';x.fillRect(0,0,512,256);x.strokeStyle='#f6c85f';x.lineWidth=6;x.strokeRect(10,10,492,236);x.fillStyle='#fbf1d9';x.textAlign='center';
 x.font='italic 34px Georgia';x.fillText('Dành riêng cho',256,70);x.fillStyle='#f6c85f';let fs=70;x.font='italic '+fs+'px Georgia';while(x.measureText(CFG.recipientName).width>440&&fs>24){fs-=4;x.font='italic '+fs+'px Georgia'}x.fillText(CFG.recipientName,256,150);x.fillStyle='#fbf1d9';x.font='italic 26px Georgia';x.fillText('Thế giới nhỏ này là của bạn đêm nay.',256,215);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;const bd=new THREE.Mesh(new THREE.PlaneGeometry(3,1.5),new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.3}));bd.position.set(0,1.85,.1);g.add(bd);
 const bk=new THREE.Mesh(new THREE.BoxGeometry(3.1,1.6,.1),mat(0x4a2e1a));bk.position.set(0,1.85,0);g.add(bk);const sg=glow(0xffc86a,4,.15);sg.position.set(0,1.8,.8);g.add(sg);scene.add(g)}
{const g=new THREE.Group();g.position.set(-5,0,8);[[.7,.7],[.5,1.6],[.34,2.3]].forEach(([r,y])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,32,32),mat(0xdde6f5,.02));s.position.y=y;g.add(s)});const n=new THREE.Mesh(new THREE.ConeGeometry(.07,.4,6),mat(0xff7a1a));n.position.set(0,2.3,.34);n.rotation.x=Math.PI/2;g.add(n);[1.75,1.6,1.45].forEach(y=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.05,8,8),mat(0x111111));b.position.set(0,y,.49);g.add(b)});[.12,-.12].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.04,8,8),mat(0x111111));e.position.set(x,2.38,.32);g.add(e)});[1,-1].forEach(s=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.9,6),mat(0x4a2e1a));a.position.set(.7*s,1.65,0);a.rotation.z=-s;g.add(a)});const sc=new THREE.Mesh(new THREE.TorusGeometry(.36,.07,8,16),mat(0xc0242b));sc.position.y=1.95;sc.rotation.x=Math.PI/2;g.add(sc);scene.add(g);window.snowmanG=g}

const lw=(x,y,z,w,h,d,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);return b};
const caneTex=cvTex(64,8,(g,w,h)=>{g.fillStyle='#f6f6f6';g.fillRect(0,0,w,h);g.fillStyle='#c0242b';g.fillRect(0,0,w/2,h)},[10,1]);
function cane(x,z,ry){const q=[];for(let i=0;i<=8;i++)q.push(new THREE.Vector3(0,i*.2,0));for(let i=1;i<=10;i++){const a=i/10*Math.PI;q.push(new THREE.Vector3(.3-.3*Math.cos(a),1.6+.3*Math.sin(a),0))}
 const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),48,.07,10),new THREE.MeshStandardMaterial({map:caneTex,emissive:0x331111,roughness:.35}));m.position.set(x,0,z);m.rotation.y=ry;scene.add(m)}
for(let z=6;z<=22;z+=3.6){cane(-2.1,z,Math.PI);cane(2.1,z,0)}
{const N=34,FP=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.8,.12),mat(0x8b5a3c),N),FL=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,10,10),new THREE.MeshBasicMaterial(),N),d=new THREE.Object3D();
 for(let i=0;i<N;i++){const sd=i%2?1:-1,z=5+Math.floor(i/2)*1.1;d.position.set(sd*1.75,.4,z);d.updateMatrix();FP.setMatrixAt(i,d.matrix);d.position.y=.88;d.updateMatrix();FL.setMatrixAt(i,d.matrix);FL.setColorAt(i,new THREE.Color(lcol[i%5]).multiplyScalar(1.3))}
 scene.add(FP,FL);[-1,1].forEach(sd=>{const r=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,18.7),mat(0x8b5a3c));r.position.set(sd*1.75,.62,14.35);scene.add(r);const r2=r.clone();r2.position.y=.3;scene.add(r2)})}
[[-14,-9],[14,-10],[-10,15],[10,16],[-21,10],[21,9],[-3,-17],[4,-18]].forEach(([x,z])=>{const g=pine(x,z,1.6),st=glow(0xffd75e,1.6,.8);st.position.y=3.4;g.add(st);for(let k=0;k<16;k++){const y=.6+Math.random()*2.2,r=Math.max(.15,1.1*(1-y/3.3)),a=Math.random()*6.28,l=new THREE.Mesh(new THREE.SphereGeometry(.06,8,8),new THREE.MeshBasicMaterial({color:lcol[k%5]}));l.position.set(r*Math.cos(a),y,r*Math.sin(a));g.add(l)}});
for(let i=0;i<12;i++){const a=Math.random()*6.28,r=7+Math.random()*13,g=new THREE.Group(),w=.5+Math.random()*.4;g.position.set(r*Math.cos(a),0,r*Math.sin(a));g.rotation.y=Math.random()*6;g.add(lw(0,w/2,0,w,w,w,mat(lcol[i%5],.1,.4)),lw(0,w/2,0,w*1.03,w*1.03,.08,ems(0xfff2c0,.3)));scene.add(g)}
/* train */
const train=[];const tp=u=>[TA*Math.cos(u),TB*Math.sin(u)];
const wheelG=new THREE.CylinderGeometry(.24,.24,.09,16).rotateX(Math.PI/2),wheelM=new THREE.MeshStandardMaterial({color:0x22232b,metalness:.6,roughness:.4});
for(let i=0;i<5;i++){const g=new THREE.Group();g.userData.w=[];
 const wh=(x,z)=>{const w=new THREE.Mesh(wheelG,wheelM);w.position.set(x,.3,z);g.add(w);g.userData.w.push(w)};
 const M=mat([0xc0242b,0x2b2b33,0x2a6fdb,0x2d8a4a,0xf0c040][i],.05,.45);
 g.add(lw(0,.36,0,i?1.9:2.2,.14,.8,mat(0x1a1a20)));
 if(!i){const bl=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,1.5,24),mat(0x9b1c24,.05,.35));bl.rotation.z=Math.PI/2;bl.position.set(.45,.95,0);g.add(bl);
  g.add(lw(-.65,1,0,.75,1,.9,M),lw(-.65,1.55,0,.95,.1,1.1,mat(0xdbe4f5,.02)));
  const fn=new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,.5,12),mat(0x1a1a20));fn.position.set(.95,1.65,0);g.add(fn);
  const dm=new THREE.Mesh(new THREE.SphereGeometry(.18,14,14),new THREE.MeshStandardMaterial({color:0xf0c040,metalness:.9,roughness:.25}));dm.position.set(.25,1.4,0);g.add(dm);
  const cc=new THREE.Mesh(new THREE.ConeGeometry(.42,.6,4),mat(0xf0c040,.1));cc.rotation.z=-Math.PI/2;cc.rotation.x=Math.PI/4;cc.position.set(1.45,.5,0);g.add(cc);
  const hl=glow(0xfff0b0,3.2,.9);hl.position.set(1.3,1,0);g.add(hl);[1,-1].forEach(sd=>g.add(lw(-.65,1.05,.46*sd,.3,.35,.02,new THREE.MeshBasicMaterial({color:0xffc35a}))));
  wh(-.7,.42);wh(-.7,-.42);wh(.1,.42);wh(.1,-.42);wh(.8,.42);wh(.8,-.42)}
 else{g.add(lw(0,.8,0,1.8,.8,.9,M),lw(0,1.24,0,1.95,.1,1.05,mat(0xdbe4f5,.02)));
  if(i===1){g.add(lw(0,1.3,0,1.4,.3,.7,mat(0x111114)));[[-.5,0xc0242b],[0,0x2a6fdb],[.5,0xf0c040]].forEach(([x,c],k)=>g.add(lw(x,1.55,(k-1)*.12,.35,.3,.35,mat(c,.15))))}
  else{[-.55,0,.55].forEach(x=>[1,-1].forEach(sd=>{g.add(lw(x,.88,.46*sd,.3,.3,.02,new THREE.MeshBasicMaterial({color:0xffc35a})));const w=glow(0xffc35a,1.4,.45);w.position.set(x,.88,.6*sd);g.add(w)}))}
  for(let k=0;k<5;k++){const l=new THREE.Mesh(new THREE.SphereGeometry(.05,8,8),new THREE.MeshBasicMaterial({color:lcol[k%5]}));l.position.set(-.8+k*.4,1.32,.5);g.add(l)}
  wh(-.6,.42);wh(-.6,-.42);wh(.6,.42);wh(.6,-.42)}
 scene.add(g);train.push(g)}
/* birds */
const birds=[];for(let i=0;i<6;i++){const g=new THREE.Group();const ws=[1,-1].map(s=>{const p=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.18),new THREE.MeshBasicMaterial({color:0xfff0d0,side:THREE.DoubleSide}));m.position.x=.25*s;p.add(m);g.add(p);return p});g.userData={ws,r:7+i*1.7,a:Math.random()*6.3,sp:.12+Math.random()*.1,y:8+Math.random()*4};scene.add(g);birds.push(g)}

const FW=[];for(let k=0;k<7;k++){const n=120,g=new THREE.BufferGeometry(),pos=new Float32Array(n*3);g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({size:2.6,map:GT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0,fog:false}));pts.frustumCulled=false;scene.add(pts);FW.push({pts,pos,vel:new Float32Array(n*3),n,t:0,st:0,rk:new THREE.Vector3(),vy:0})}
function launch(){const f=FW.find(f=>!f.st);if(!f)return;const a=Math.random()*6.28,r=22+Math.random()*24;f.rk.set(r*Math.cos(a),1,r*Math.sin(a));f.vy=21+Math.random()*7;f.st=1;f.pts.material.color.setHSL(Math.random(),1,.62);f.pts.material.opacity=1;f.pts.material.size=1.4}
const tmp2=new THREE.Vector3();let nextFW=0;
function fwUpdate(dt){EX.update(dt,T,started);FW.forEach(f=>{const p=f.pos;if(f.st===1){f.rk.y+=f.vy*dt;f.vy-=9*dt;for(let i=0;i<f.n;i++){p[i*3]=f.rk.x;p[i*3+1]=f.rk.y;p[i*3+2]=f.rk.z}
  if(f.vy<1.5){f.st=2;f.t=0;f.pts.material.size=2.6;const sp=7+Math.random()*4;for(let i=0;i<f.n;i++){const v=rdir(tmp2.set(0,0,0)).multiplyScalar(sp*(.85+Math.random()*.15));f.vel[i*3]=v.x;f.vel[i*3+1]=v.y;f.vel[i*3+2]=v.z}if(ac&&musicOn)tone(90+Math.random()*60,ac.currentTime,.5,.14)}
  f.pts.geometry.attributes.position.needsUpdate=true}
 else if(f.st===2){f.t+=dt;for(let i=0;i<f.n;i++){p[i*3]+=f.vel[i*3]*dt;p[i*3+1]+=f.vel[i*3+1]*dt;p[i*3+2]+=f.vel[i*3+2]*dt;f.vel[i*3]*=.975;f.vel[i*3+1]=f.vel[i*3+1]*.975-2.4*dt;f.vel[i*3+2]*=.975}
  f.pts.material.opacity=Math.max(0,1-f.t/2.4);f.pts.geometry.attributes.position.needsUpdate=true;if(f.t>2.4){f.st=0;f.pts.material.opacity=0}}})}
/* santa */
const santa=new THREE.Group();scene.add(santa);
{const sl=new THREE.Mesh(new THREE.BoxGeometry(2.4,.7,1.2),mat(0xb3202a,.15));sl.position.y=.5;santa.add(sl);
 const fr=new THREE.Mesh(new THREE.BoxGeometry(.2,1,1.2),mat(0xb3202a,.15));fr.position.set(1.2,.8,0);santa.add(fr);
 [.55,-.55].forEach(z=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,6,16,Math.PI),ems(0xf0c040,.6));r.rotation.z=Math.PI;r.position.set(.9,.1,z);r.scale.set(2.4,.6,1);santa.add(r)});
 const body=new THREE.Mesh(new THREE.SphereGeometry(.55,28,28),mat(0xd62b2b,.15));body.position.set(.2,1.35,0);santa.add(body);
 const hd=new THREE.Mesh(new THREE.SphereGeometry(.3,28,28),mat(0xffd9b8));hd.position.set(.2,2,0);santa.add(hd);
 const br=new THREE.Mesh(new THREE.SphereGeometry(.26,10,10),mat(0xffffff,.1));br.position.set(.4,1.85,0);santa.add(br);
 const ht=new THREE.Mesh(new THREE.ConeGeometry(.3,.6,10),mat(0xd62b2b));ht.position.set(.2,2.4,0);ht.rotation.z=.2;santa.add(ht);const pm=new THREE.Mesh(new THREE.SphereGeometry(.1,12,12),mat(0xffffff,.1));pm.position.set(.05,2.7,0);santa.add(pm);
 const bt=new THREE.Mesh(new THREE.TorusGeometry(.53,.06,8,24),mat(0x1a1a1a));bt.rotation.x=Math.PI/2;bt.position.set(.2,1.25,0);santa.add(bt);const bk=new THREE.Mesh(new THREE.BoxGeometry(.14,.12,.08),ems(0xf0c040,.6));bk.position.set(.72,1.25,0);santa.add(bk);
 [.09,-.09].forEach(z=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,8),mat(0x111111));e.position.set(.47,2.05,z);santa.add(e)});
 [[-.3,.85,.3,0x2a6fdb],[0,.85,-.3,0x2d8a4a],[.6,.85,-.2,0xf0c040]].forEach(([x,y,z,c])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.4,.35,.35),mat(c,.1));b.position.set(x,y,z);b.rotation.y=x;santa.add(b)});
 window.bag=new THREE.Mesh(new THREE.SphereGeometry(.7,28,28),mat(0x6b4426));bag.position.set(-1,1.2,0);santa.add(bag);
 window.bagG=glow(0xffd36a,4,.3);bagG.position.copy(bag.position);santa.add(bagG)}
const deer=[];for(let i=0;i<3;i++){const d=new THREE.Group();d.position.set(3.2+i*1.9,.9,0);const m=mat(0x8b5a2b);
 const b=new THREE.Mesh(new THREE.BoxGeometry(1,.45,.38),m);d.add(b);const h=new THREE.Mesh(new THREE.BoxGeometry(.35,.3,.3),m);h.position.set(.65,.35,0);d.add(h);
 [-.35,.35].forEach(x=>[-.13,.13].forEach(z=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.08),m);l.position.set(x,-.35,z);l.geometry.translate(0,-.2,0);l.position.y=-.1;d.add(l);d.userData.l=(d.userData.l||[]).concat(l)}));
 [.1,-.1].forEach(z=>{const a=new THREE.Mesh(new THREE.BoxGeometry(.05,.4,.05),mat(0x5a3a1a));a.position.set(.6,.65,z);a.rotation.z=-.3;d.add(a)});
 if(!i){const n=new THREE.Mesh(new THREE.SphereGeometry(.07),ems(0xff2020,3));n.position.set(.85,.33,0);d.add(n);const ng=glow(0xff4040,.8,.9);ng.position.copy(n.position);d.add(ng)}
 const rn=new THREE.Mesh(new THREE.BoxGeometry(.9,.03,.03),mat(0xf0c040));rn.position.set(-.9-(i?0:0),.3,0);d.add(rn);santa.add(d);deer.push(d)}
const trailAnchor=new THREE.Object3D();trailAnchor.position.set(-2.2,.6,0);santa.add(trailAnchor);

/* snow */
const SN=mobile?800:2200,snP=new Float32Array(SN*3),snV=new Float32Array(SN),snG=new THREE.BufferGeometry();
for(let i=0;i<SN;i++){snP[i*3]=R.randFloatSpread(80);snP[i*3+1]=Math.random()*34;snP[i*3+2]=R.randFloatSpread(80);snV[i]=.8+Math.random()*1.8}
snG.setAttribute('position',new THREE.BufferAttribute(snP,3));scene.add(new THREE.Points(snG,new THREE.PointsMaterial({color:0xffffff,size:.28,map:GT,transparent:true,depthWrite:false,opacity:.85})));
/* ambient sparkles */
{const p=[];for(let i=0;i<90;i++)p.push(R.randFloatSpread(30),Math.random()*14,R.randFloatSpread(30));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));window.spark=new THREE.Points(g,new THREE.PointsMaterial({color:0xffd98a,size:.35,map:GT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(spark)}
/* bursts */
const bursts=[];for(let i=0;i<140;i++){const s=glow(0xffd36a,.55,0);s.visible=false;s.userData={life:0,v:new THREE.Vector3(),d:1.2};scene.add(s);bursts.push(s)}
let bi=0;const burst=(p,n=10,sp=1.4,d=1.2)=>{for(let i=0;i<n;i++){const s=bursts[bi++%bursts.length];s.position.copy(p);s.userData.life=1;s.userData.d=d;rdir(s.userData.v).multiplyScalar(sp);s.visible=true}};
const EX = createExtras({ scene, cam, GT, MEMBERS, mobile, R, Y, burst, sfx: f => sfx(f), $ });

/* photos */
function polaroid(cfg,idx){const c=document.createElement('canvas');c.width=512;c.height=640;const g=c.getContext('2d');g.scale(2,2);
 const draw=img=>{g.fillStyle='#fbf3e0';g.fillRect(0,0,256,320);
  if(img){const s=Math.max(224/img.width,224/img.height);g.save();g.beginPath();g.rect(16,16,224,224);g.clip();g.drawImage(img,128-img.width*s/2,128-img.height*s/2,img.width*s,img.height*s);g.restore()}
  else{const h=(idx*47+200)%360,gr=g.createLinearGradient(0,16,0,240);gr.addColorStop(0,'hsl('+h+',55%,28%)');gr.addColorStop(1,'hsl('+((h+50)%360)+',60%,55%)');g.fillStyle=gr;g.fillRect(16,16,224,224);g.fillStyle='rgba(255,255,255,.85)';g.font='84px serif';g.textAlign='center';g.fillText(['❄','★','♥','☃','✦','☾','✿','⌂'][idx%8],128,150)}
  g.fillStyle='#4a3a2a';g.font='italic 22px Georgia';g.textAlign='center';g.fillText(cfg.caption||'',128,282);tex.needsUpdate=true};
 const tex=new THREE.CanvasTexture(c);tex.anisotropy=8;draw(null);if(cfg.src){const im=new Image();im.onload=()=>draw(im);im.src=cfg.src}return{tex,canvas:c}}
const photos=[],slots=[];

// Tạo 36 vị trí đính ảnh trên cây thông
for(let row=0;row<6;row++){
    // 6 tầng chiều cao
    const y=2.3+row*1.2;

    // Bán kính theo hình dáng cây thông
    const r=treeR(y)+.6;

    // Mỗi tầng có 6 ảnh
    for(let col=0;col<6;col++){
        // Xoay lệch góc giữa các tầng
        const a=col*(Math.PI*2/6)+row*.35;

        slots.push({  
            y,
            a,
            used:false,
            pos:new THREE.Vector3(
                r*Math.cos(a),
                y,
                r*Math.sin(a)
            )
        });
    }
}
const TC={};
Array.from({length:CFG.totalPhotos},(_,i)=>({
    ...PHOTOS[i%PHOTOS.length],
    id:i+1,
    bi:i%PHOTOS.length,
    member:MEMBERS[i%MEMBERS.length],
    memberIndex:i%MEMBERS.length,
    attachToTree:i<36
})).forEach((cfg,i)=>{
const pl=TC[cfg.bi]||(TC[cfg.bi]=polaroid(cfg,cfg.bi)),g=new THREE.Group(),s=(cfg.scale||1)*(.85+Math.random()*.3);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1.05*s,1.31*s),new THREE.MeshBasicMaterial({map:pl.tex,color:0xc8c8c8,side:THREE.DoubleSide}));g.add(m);
 const gl=glow(0xffd98a,2.8*s,0);gl.position.z=-.03;g.add(gl);g.visible=false;scene.add(g);m.userData.photo=g;
 g.userData={cfg,m,gl,pl,state:'waiting',t0:0,vel:new THREE.Vector3(),orbit:{a:0,r:5+Math.random()*10,y:3+Math.random()*11,ph:Math.random()*9},hover:0,hovering:false,dropAt:0,treeAt:0,p0:new THREE.Vector3(),p2:new THREE.Vector3(),u:0,slot:null,sc:1};photos.push(g)});
let nextDrop=0,lastDropT=-9;
function dropOne(){let p=photos.find(p=>p.userData.state==='waiting');
 if(p){p.userData.dropAt=T;p.userData.state='queued';return}
 p=photos.filter(p=>p.userData.state==='floating'&&!p.userData.hovering&&T-p.userData.born>8).sort((a,b)=>a.userData.born-b.userData.born)[0];
 if(p){p.userData.state='recycling';p.userData.t0=T}}
const attachedCount=()=>photos.filter(p=>p.userData.state==='attached'||p.userData.state==='movingToTree').length;

/* interaction */
const rc=new THREE.Raycaster(),mv=new THREE.Vector2();let down=null,viewing=null,dim=0,goal=null;
const ray=e=>{mv.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1);rc.setFromCamera(mv,cam)};
function hit(e){ray(e);const h=rc.intersectObjects(photos.filter(p=>p.visible).map(p=>p.userData.m),false)[0];if(h)return{photo:h.object.userData.photo};
 const gh=rc.intersectObjects(gifts,true)[0];if(gh){let o=gh.object;while(o&&!o.userData.gift)o=o.parent;if(o)return{gift:o}}return null}
const el=renderer.domElement;
let starPulse=0;
const FX=createInteract({scene,cam,renderer,$,R,burst,sfx:f=>sfx(f),tree,santa,train,star,mobile,onStar:()=>{starPulse=1}});
const FE=createEffects({scene,cam,renderer,ctl,$,R,burst,sfx:f=>sfx(f),glow,GT,tree,star,LI,NL,lcol,bells,gh,mobile,closeAll:()=>closeAll(),snowman:()=>window.snowmanG});
el.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};idle=0});
el.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<7)pick(e);down=null});
el.addEventListener('pointermove',e=>{if(down)return;const h=hit(e);photos.forEach(p=>p.userData.hovering=false);gifts.forEach(g=>g.userData.hov=false);if(h&&h.photo)h.photo.userData.hovering=true;if(h&&h.gift)h.gift.userData.hov=true;el.style.cursor=h?'pointer':'grab';FX.move(e,h)});


let letterTimer = null;
let pageTimer = null;
let unlocked = false;
let specialSeen = false;

/* ===== PHẦN RIÊNG CHO KHÁNH NHI (sửa nội dung & ảnh ở đây) ===== */
const SPECIAL = {
    photoId: 20,          // ảnh số 20 trong PHOTOS
    password: "1805",
    pages: [              // mỗi trang = 1 ảnh + 1 đoạn thư; tự chuyển trang
        {  src: import.meta.env.BASE_URL + "images/20.jpg",text: `Gửi Khánh Nhi,\n\nGiáng Sinh năm nay, anh muốn dành riêng một góc nhỏ trong khu vườn tuyết này cho bạn. 
Anh muốn tạo ra một điều gì đó thật đặc biệt, để khi bạn mở nó ra, bạn có thể cảm nhận được rằng có một người đã nghĩ về bạn.
\nHy vọng bạn sẽ mỉm cười khi nhìn thấy nơi này.` },
        { src: import.meta.env.BASE_URL + "images/20-1.jpg", text: `Anh không biết phải nói thế nào cho thật hay, chỉ biết rằng anh luôn cảm thấy vui khi nhìn thấy nụ cười của bạn.
\nĐây là món quà tinh thần anh muốn dành riêng cho bạn. Và thật ra, anh vẫn còn một món quà khác đang chờ đến Giáng Sinh để được trao tận tay bạn.
\nMong rằng bạn sẽ thích cả hai món quà này.` },
        { src: import.meta.env.BASE_URL + "images/20-2.jpg", text: `Mong bạn luôn có đủ sức khỏe, bình yên trong tâm hồn, gặp được những người chân thành và có thật nhiều lý do để mỉm cười.
Đặc biệt, mong rằng chặng đường thực tập sắp tới của bạn sẽ thật thuận lợi. Dù có khó khăn hay áp lực, hãy tin rằng bạn có thể làm tốt hơn những gì mình nghĩ.
Bạn xứng đáng với những điều tốt đẹp, không chỉ trong mùa Giáng Sinh mà còn trong tất cả những ngày bình thường sau này.` },
        { src: import.meta.env.BASE_URL + "images/20-3.jpg", text: `Merry Christmas, Khánh Nhi! 🎄\n
Nếu có thể gửi một điều ước đến ông già Noel, anh sẽ ước rằng nụ cười ấy sẽ luôn ở trên môi bạn.
\nChúc bạn một mùa Giáng Sinh thật ấm áp!
            \nFrom: Một người luôn mong được nhìn thấy bạn cười.` }
    ]
};

function showLetter(pages, special) {
    clearInterval(letterTimer);
    clearTimeout(pageTimer);
    letterTimer = null;

    const pv = $('pv');
    const card = $('pcard');
    const content = $('pc');
    const img = $('pi');
    const dots = $('pdots');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    pv.classList.toggle('special', !!special);
    FE.petals(!!special);

    // Chữ ẩn dài nhất giữ chỗ để khung không bị giãn khi gõ
    const longest = pages.reduce((a, p) => p.text.length > a.length ? p.text : a, '');
    const ghost = document.createElement('span');
    const typed = document.createElement('span');
    ghost.className = 'ghost';
    typed.className = 'typed';
    ghost.textContent = longest;
    content.innerHTML = '';
    content.append(ghost, typed);
    content.scrollTop = 0;

    dots.innerHTML = pages.length > 1 ? pages.map(() => '<i></i>').join('') : '';

    let page = -1, idx = 0, chars = [], typing = false;

    const setDots = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i === page));

    const finishPage = () => {
        clearInterval(letterTimer);
        letterTimer = null;
        typed.textContent = pages[page].text;
        typed.classList.remove('typing');
        typing = false;
        if (special && page === pages.length - 1) EX.showPuzzleButton(true);
        if (!reduce && page < pages.length - 1) pageTimer = setTimeout(nextPage, 2600);
    };

    const startPage = n => {
        clearTimeout(pageTimer);
        clearInterval(letterTimer);
        page = n;
        EX.showPuzzleButton(false);
        setDots();
        chars = Array.from(pages[n].text);
        idx = 0;
        typed.textContent = '';
        typed.classList.add('typing');
        typing = true;
        content.scrollTop = 0;

        if (n === 0) {
            img.src = pages[0].src;
        } else if (pages[n].src && pages[n].src !== pages[n - 1].src) {
            img.classList.add('swap');
            setTimeout(() => { img.src = pages[n].src; img.classList.remove('swap'); }, 350);
        }

        if (reduce) { finishPage(); return; }

        let wait = n === 0 ? 32 : 16;
        letterTimer = setInterval(() => {
            if (wait > 0) { wait--; return; }
            typed.textContent += chars[idx++];
            content.scrollTop = content.scrollHeight;
            if (idx >= chars.length) finishPage();
        }, 28);
    };

    const nextPage = () => {
        clearTimeout(pageTimer);
        if (page < pages.length - 1) startPage(page + 1);
    };

    // Chạm vào thư: hiện đủ chữ, chạm lần nữa: sang trang tiếp
    content.onclick = () => { if (typing) finishPage(); else nextPage(); };

    // Mở thiệp (khởi động lại animation mỗi lần mở)
    pv.classList.remove('on');
    void pv.offsetWidth;
    pv.classList.add('on');
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = 'letterOpen .85s cubic-bezier(.2,.8,.2,1) both';

    startPage(0);
}

function askPassword(onOk) {
    const m = $('pwm'), i = $('pwi'), e = $('pwe'), paper = m.querySelector('.paper');
    i.value = '';
    e.textContent = '';
    m.classList.add('on');
    setTimeout(() => i.focus(), 80);

    const submit = () => {
        if (i.value.trim() === SPECIAL.password) {
            unlocked = true;
            m.classList.remove('on');
            sfx(784);
            onOk();
        } else {
            e.textContent = 'Chưa đúng rồi, thử lại nhé 💌';
            i.value = '';
            paper.classList.remove('shake');
            void paper.offsetWidth;
            paper.classList.add('shake');
            sfx(220);
        }
    };
    $('pwb').onclick = submit;
    i.onkeydown = ev => { if (ev.key === 'Enter') submit(); };
}

function pick(e) {
    const h = hit(e);
   if (!h) { if (FE.tap(e)) return; FX.tap(e); return; }

    if (h.photo) {
        const u = h.photo.userData;
        const member = u.cfg.member || {
            name: CFG.recipientName,
            wish: CFG.christmasWish
        };

        viewing = h.photo;
        u.prev = u.state;
        u.state = 'viewing';
        dim = 1;
        sfx(660);

        const src = u.cfg.src || u.pl.canvas.toDataURL();

        // Ảnh của Khánh Nhi: cần mật khẩu, thiệp riêng nhiều trang
if (u.cfg.member && u.cfg.member.name.includes('Khánh Nhi')) {
            const pages = SPECIAL.pages.map((p, k) => ({ ...p, src: p.src || (k === 0 ? src : SPECIAL.pages[0].src || src) }));
            if (unlocked) { specialSeen = true; showLetter(pages, true); }
            else askPassword(() => {
                burst(h.photo.position.clone(), 30, 3, 1.2);
                EX.nameFirework('Khánh Nhi', { faceCamera: true });
                FE.confetti(h.photo.position.clone());
                specialSeen = true;
                showLetter(pages, true);
            });
            return;
        }

        const letter = `Gửi ${member.name},

${member.wish}

Chúc bạn một mùa Giáng Sinh an lành, ấm áp và thật nhiều niềm vui!

Merry Christmas! 🎄
${CFG.senderName}`;

        showLetter([{ src, text: letter }], false);
    } else {
        const g = h.gift;
        const d = g.userData;

        d.open = 1;
        FE.confetti(g.position.clone().setY(1.2));
        sfx(880);
        dim = .6;

        $('gt').textContent = d.gift.t;
        $('gb').textContent = d.gift.b();

        setTimeout(() => {
            if (d.open) $('gm').classList.add('on');
        }, 650);
    }
}


function closeAll(){FE.petals(false);if(specialSeen){specialSeen=false;setTimeout(()=>EX.nameFirework('Khánh Nhi',{faceCamera:true}),700)}clearInterval(letterTimer);letterTimer=null;clearTimeout(pageTimer);document.querySelectorAll('.modal').forEach(m=>m.classList.remove('on'));if(viewing){viewing.userData.state=viewing.userData.prev;viewing=null}gifts.forEach(g=>g.userData.open=0);dim=0}
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=e=>{e.stopPropagation();closeAll()});
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('pointerdown',e=>{if(e.target===m)closeAll()}));
addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});

/* audio: generated music box */
let ac,master,mT,musicOn=false;
const ensure=()=>{if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=+$('vol').value*.5;master.connect(ac.destination)};
function tone(f,t,d=1.5,v=.17){const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.05)}
// ===== MP3 BACKGROUND MUSIC =====
const bgMusic = new Audio(import.meta.env.BASE_URL + 'Last-Christmas.mp3');

bgMusic.loop = true;
bgMusic.preload = 'auto';
function setMusic(on) {
  musicOn = on;

  if (on) {
    bgMusic.volume = Number($('vol').value) * 0.5;

    bgMusic.play().catch(error => {
      console.warn('Không thể phát nhạc:', error);
      musicOn = false;
    });
  } else {
    bgMusic.pause();
  }
}
const sfx=f=>{if(!ac||!musicOn)return;const t=ac.currentTime;tone(f,t,.9,.2);tone(f*1.5,t+.1,.9,.14)};
$('bm').onclick = () => setMusic(!musicOn);

$('vol').oninput = e => {
    const volume = Number(e.target.value) * 0.5;

    if (master) {
        master.gain.value = volume;
    }

    bgMusic.volume = volume;
};

bgMusic.volume = Number($('vol').value) * 0.5;
const flyTo=(p,t)=>{ctl.autoRotate=false;goal={p,t,k:0}};
$('br').onclick=()=>{flyTo(HOME.p.clone(),HOME.t.clone());ctl.autoRotate=true};
$('bf').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
$('bl').onclick=()=>{flyTo(new THREE.Vector3(0,7,19),new THREE.Vector3(0,5,0));dim=.7;sfx(523);burst(new THREE.Vector3(0,9,0),30,3,1.4);setTimeout(()=>$('lm').classList.add('on'),700)};
let started=false,tStart=0;
$('enter').onclick=()=>{started=true;tStart=T;if(CFG.musicEnabled)setMusic(true);$('intro').classList.add('out');setTimeout(()=>$('intro').remove(),1300);$('ui').style.display='flex';$('hint').style.opacity=1;setTimeout(()=>$('hint').style.opacity=0,9000);EX.start(T);FE.start()};

/* loop */
let T=0,last=performance.now(),prevSx=-99;const SP=CFG.dropEverySec,tmp=new THREE.Vector3(),bagW=new THREE.Vector3();
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;T+=dt;
 idle+=dt;if(!ctl.autoRotate&&idle>10&&!document.querySelector('.modal.on')&&!goal)ctl.autoRotate=true;
 if(goal){cam.position.lerp(goal.p,.05);ctl.target.lerp(goal.t,.05);goal.k+=dt;if(goal.k>2)goal=null}
ctl.update();FX.update(dt);FE.update(dt);
 amb.intensity+=((dim?.6*(1-.55*dim):.6)-amb.intensity)*.08;if(bloom)bloom.strength+=((dim?.2:.32)-bloom.strength)*.08;
 stars.material.opacity=.75+.25*Math.sin(T*2.3);glit.material.opacity=.45+.45*Math.sin(T*3);star.rotation.y=T;starPulse*=Math.exp(-dt*1.5);star.scale.setScalar(1+.08*Math.sin(T*3)+starPulse);
 for(let i=0;i<NL;i++){const s=(.55+.55*Math.abs(Math.sin(T*1.6+lph[i])))*(1+FX.wave(lpos[i][1]))*FE.lightMul(i);D.position.set(...lpos[i]);D.scale.setScalar(s);D.updateMatrix();LI.setMatrixAt(i,D.matrix)}LI.instanceMatrix.needsUpdate=true;
 D.scale.setScalar(1);treeL.intensity=1.4+.25*Math.sin(T*1.7);spark.rotation.y=T*.03;spark.position.y=Math.sin(T*.4)*.5;
 const pa=snG.attributes.position.array;for(let i=0;i<SN;i++){pa[i*3+1]-=snV[i]*dt*(1+FX.gust*1.5);pa[i*3]+=(Math.sin(T+i)*.25+FX.wind*9)*dt;if(pa[i*3]>40)pa[i*3]-=80;else if(pa[i*3]<-40)pa[i*3]+=80;if(pa[i*3+1]<0)pa[i*3+1]=34}snG.attributes.position.needsUpdate=true;
 smoke.forEach(s=>{const u=s.userData,k=(T*.13+u.ph)%1;s.position.set(u.b.x+Math.sin(k*6+u.ph*9)*.4+k*1.5,u.b.y+k*4.5,u.b.z);s.scale.setScalar(.6+k*2.4);s.material.opacity=.4*(1-k)*Math.min(1,k*6)});
 train.forEach((g,i)=>{const u=T*.09-i*.1,[x,z]=tp(u),dx=-TA*Math.sin(u),dz=TB*Math.cos(u);g.position.set(x,.2,z);g.rotation.y=Math.atan2(-dz,dx);g.userData.w.forEach(w=>w.rotation.z=-T*8);if(!i&&Math.random()<.25)burst(tmp.set(x,2.2,z),1,.6,.9)});
 birds.forEach((g,i)=>{const u=g.userData;u.a+=u.sp*dt;g.position.set(u.r*Math.cos(u.a),u.y+Math.sin(T+i)*.4,u.r*Math.sin(u.a));g.rotation.y=-u.a;const f=Math.sin(T*10+i)*.7;u.ws[0].rotation.z=f;u.ws[1].rotation.z=-f});
 bells.forEach((b,i)=>b.rotation.z=Math.sin(T*2.2+i)*.25+FE.bellSwing(b));
 const ph=((T-tStart+SP*.31)%SP)/SP,sx=-38+ph*76;
santa.position.set(sx,14+Math.sin(ph*Math.PI)*4,-10+Math.sin(ph*6.28)*3);santa.position.y+=FX.santaHop;santa.rotation.z=Math.cos(ph*Math.PI)*-.18;
 deer.forEach((d,i)=>d.userData.l.forEach((l,j)=>l.rotation.z=Math.sin(T*9+i+(j%2)*3)*.6));
if(started&&T>nextDrop){
    // Phun 3 ảnh trong mỗi đợt
    for(let i=0;i<3;i++){
        dropOne();
    }

    // Thời gian giữa các đợt phun
    nextDrop=T+CFG.dropInterval*(.8+Math.random()*.8);
}
 bagG.material.opacity=.3+.6*Math.max(0,1-(T-lastDropT)*2.5);
 trailAnchor.getWorldPosition(tmp);if(Math.random()<.7)burst(tmp,1,.4,.8);
 bag.getWorldPosition(bagW);
 photos.forEach(p=>{const u=p.userData;u.hover+=((u.hovering?1:0)-u.hover)*Math.min(1,8*dt);
  u.gl.material.opacity+=((u.hovering?.95:u.state==='floating'?.3:u.state==='movingToTree'?.8:u.state==='attached'?.35:u.state==='dropping'?.8:0)-u.gl.material.opacity)*.1;
  if(u.state!=='queued'&&u.state!=='waiting'){const sc=1+.18*u.hover;u.sc+=(sc-u.sc)*.15;if(u.state!=='dropping')p.scale.setScalar(u.sc)}
  switch(u.state){
  case 'recycling':{const k=(T-u.t0)/.7;p.scale.setScalar(Math.max(.001,1-k));if(k>=1){p.visible=false;u.state='queued';u.dropAt=T+.1}break}
case 'queued':if(T>=u.dropAt){
    u.state='dropping';
    u.t0=T;
    lastDropT=T;
    p.visible=true;
    p.position.copy(bagW);
    p.scale.setScalar(.01);

    // Tăng lực phóng ảnh theo nhiều hướng
    u.vel.set(
        4.5 + R.randFloatSpread(5),
        R.randFloat(3, 7),
        R.randFloatSpread(8)
    );

    // Hiệu ứng ánh sáng khi ảnh được phun ra
    burst(bagW,10,3.5,1);

    if(Math.random()<.35)sfx(990);
}break;
  case 'dropping':{p.position.addScaledVector(u.vel,dt);u.vel.multiplyScalar(1-.5*dt);u.vel.y-=2.5*dt;p.rotation.y+=dt*4;p.rotation.z=Math.sin(T*3)*.2;p.scale.setScalar(Math.min(1,(T-u.t0)*2));
   if(Math.random()<.3)burst(p.position,1,.6,.8);
if(T-u.t0>1.5){
    u.state='floating';
    u.born=T;
    u.tgt=null;
    u.tT=0;
    u.treeAt=T+1+Math.random()*2;
}
break}
  case 'floating':{const ob=u.orbit;
   if(!u.tgt||T>u.tT||p.position.distanceTo(u.tgt)<1.5){const a=Math.random()*6.2832,r=5+Math.random()*13;u.tgt=new THREE.Vector3(r*Math.cos(a),3+Math.random()*12,r*Math.sin(a));u.tT=T+5+Math.random()*7}
  const sp=(u.cfg.floatingSpeed*22+1.2)*(1-.9*u.hover);tmp.copy(u.tgt).sub(p.position).normalize().multiplyScalar(sp);u.vel.lerp(tmp,Math.min(1,.7*dt));
   p.position.addScaledVector(u.vel,dt);p.position.y=Math.max(2.2,p.position.y+Math.sin(T*1.1+ob.ph)*.35*dt);
   {const hd=Math.hypot(p.position.x,p.position.z),lim=p.position.y<11?treeR(Math.max(1.3,p.position.y))+1.4:1;if(hd<lim&&hd>.01){const k=(lim-hd)*dt*3/hd;p.position.x+=p.position.x*k;p.position.z+=p.position.z*k}}
   p.rotation.y+=dt*(.6-.5*u.hover)*(ob.ph>4.5?1:-1);p.rotation.x=Math.sin(T*.5+ob.ph)*.18;p.rotation.z=Math.sin(T*.4+ob.ph)*.14;
   if(u.cfg.attachToTree&&T>u.treeAt&&attachedCount()<CFG.maxAttached&&!u.hovering){const fs=slots.filter(s=>!s.used);if(fs.length){const s=fs[Math.floor(Math.random()*fs.length)];s.used=true;u.slot=s;u.state='movingToTree';u.u=0;u.p0.copy(p.position);u.p2.copy(s.pos)}else u.treeAt=T+10}break}
  case 'movingToTree':{u.u=Math.min(1,u.u+dt/1.5);const e=u.u*u.u*(3-2*u.u),mid=u.p0.clone().lerp(u.p2,.5);mid.y+=3;mid.x*=1.3;mid.z*=1.3;
   const a=u.p0.clone().lerp(mid,e),b=mid.clone().lerp(u.p2,e);p.position.copy(a.lerp(b,e));p.lookAt(cam.position);if(Math.random()<.4)burst(p.position,1,.5,.8);
   if(u.u>=1){u.state='attached';burst(p.position,20,2,1.2);sfx(1175)}break}
  case 'attached':p.position.copy(u.slot.pos);p.position.y+=Math.sin(T*1.5+u.slot.a)*.04;p.lookAt(p.position.x*3,p.position.y,p.position.z*3);p.rotateZ(Math.sin(T*1.4+u.slot.a)*.1);break;
  }});
 if(started&&T>nextFW){launch();if(Math.random()<.4)launch();nextFW=T+1.5+Math.random()*2.5}fwUpdate(dt);
 bursts.forEach(s=>{const d=s.userData;if(d.life>0){d.life-=dt/d.d;s.position.addScaledVector(d.v,dt);s.material.opacity=Math.max(0,d.life);if(d.life<=0)s.visible=false}});
 gifts.forEach(g=>{const d=g.userData;d.lid.rotation.z+=((d.open?-1.9:0)-d.lid.rotation.z)*.12;d.gl.material.opacity+=((d.open?.95:d.hov?.6:0)-d.gl.material.opacity)*.1;g.position.y=d.hov?.06*Math.sin(T*8)+.06:0});
 composer?composer.render():renderer.render(scene,cam)}
scene.traverse(o=>{if(o.isMesh&&o.material&&!o.material.isMeshBasicMaterial){o.castShadow=!mobile&&o.geometry.type!=='PlaneGeometry';o.receiveShadow=!mobile}});
requestAnimationFrame(frame);
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);if(composer)composer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()});
el.addEventListener('webglcontextlost',e=>{e.preventDefault();$('nogl').classList.add('on')});
}