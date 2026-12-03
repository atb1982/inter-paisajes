import * as THREE from 'three';
const R=4.19,H=2*Math.PI*R/(15360/1080),EYE=1.6,DUR=30000,FADE=1000;
const Q=new URLSearchParams(location.search);
let N=+(Q.get('n')||1),playing=Q.get('play')==='1';
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.xr.enabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x050505);
const camera=new THREE.PerspectiveCamera(70,1,0.05,50);camera.position.set(0,EYE,0);
const rig=new THREE.Group();rig.add(camera);scene.add(rig);
const geo=new THREE.CylinderGeometry(R,R,H,256,1,true);
const mat=new THREE.MeshBasicMaterial({side:THREE.BackSide,color:0xffffff});
const wall=new THREE.Mesh(geo,mat);wall.position.y=EYE;scene.add(wall);
const floor=new THREE.Mesh(new THREE.CircleGeometry(R,96),new THREE.MeshBasicMaterial({color:0x0f100f}));floor.rotation.x=-Math.PI/2;scene.add(floor);
const ring=new THREE.Mesh(new THREE.RingGeometry(R-0.02,R,128),new THREE.MeshBasicMaterial({color:0x2a2b29}));ring.rotation.x=-Math.PI/2;ring.position.y=0.002;scene.add(ring);
const loader=new THREE.TextureLoader();const maxW=renderer.capabilities.maxTextureSize;
const cache={};
function tex(p){const url=p.strip.replace('assets/strips/','assets/strips-hd/');if(cache[url])return cache[url];
 cache[url]=new Promise(res=>loader.load(url,t=>{let img=t.image;if(img.width>maxW){const cv=document.createElement('canvas');cv.width=maxW;cv.height=Math.round(img.height*maxW/img.width);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);t=new THREE.CanvasTexture(cv);}
  t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.repeat.x=-1;t.offset.x=0.5;t.anisotropy=renderer.capabilities.getMaxAnisotropy();res(t);}));return cache[url];}
let P=[],cur=null,elapsed=0,fade=1,fading=0,yaw=0,pitch=0,last=performance.now();
const ui=id=>document.getElementById(id);
function labels(){ui('vtitle').textContent=cur?`${pad(cur.n)} / ${P.length} · ${name(cur)}`:'';ui('vplay').textContent=playing?'❚❚ '+t('pause'):'▶ '+t('play');
 ui('vhint').textContent=t('vr_hint');ui('vback').textContent='← '+t('nav_panels');ui('vxr').textContent=t('vr_enter');
 ui('vsel').innerHTML=P.map(p=>`<option value="${p.n}" ${cur&&p.n===cur.n?'selected':''}>${pad(p.n)} · ${name(p)}</option>`).join('');document.title=`${t('vr_title')} | ${brand()}`;}
async function show(p,instant){const t2=await tex(p);mat.map=t2;mat.needsUpdate=true;cur=p;elapsed=0;labels();history.replaceState(null,'',`vr.html?n=${p.n}${playing?'&play=1':''}`);
 const i=P.indexOf(p);tex(P[(i+1)%P.length]);}
function step(d){const i=P.indexOf(cur);return P[(i+d+P.length)%P.length];}
function go(p){if(fading)return;fading=-1;setTimeout(()=>show(p).then(()=>{fading=1;}),FADE);}
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
addEventListener('resize',resize);resize();
let drag=null;canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch};canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag)return;const k=camera.fov/innerHeight*Math.PI/180;yaw=drag.yaw+(e.clientX-drag.x)*k;pitch=Math.max(-1,Math.min(1,drag.pitch+(e.clientY-drag.y)*k));});
canvas.addEventListener('pointerup',()=>{drag=null;});
canvas.addEventListener('wheel',e=>{camera.fov=Math.max(35,Math.min(100,camera.fov+e.deltaY*0.03));camera.updateProjectionMatrix();e.preventDefault();},{passive:false});
addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();toggle();}else if(e.key==='ArrowRight')go(step(1));else if(e.key==='ArrowLeft')go(step(-1));});
function toggle(){playing=!playing;last=performance.now();labels();history.replaceState(null,'',`vr.html?n=${cur.n}${playing?'&play=1':''}`);}
ui('vplay').onclick=toggle;ui('vprev').onclick=()=>go(step(-1));ui('vnext').onclick=()=>go(step(1));ui('vsel').onchange=e=>go(P.find(p=>p.n===+e.target.value));
const c0=renderer.xr.getController(0),c1=renderer.xr.getController(1);[c0,c1].forEach(c=>{c.addEventListener('select',()=>go(step(1)));rig.add(c);});
if(navigator.xr&&navigator.xr.isSessionSupported){navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(ok)ui('vxr').hidden=false;});}
ui('vxr').onclick=async()=>{const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor']});renderer.xr.setReferenceSpaceType('local-floor');await renderer.xr.setSession(s);if(!playing)toggle();};
renderer.setAnimationLoop(now=>{const dt=Math.min(now-last,100);last=now;
 if(fading===-1){fade=Math.max(0,fade-dt/FADE);}else if(fading===1){fade=Math.min(1,fade+dt/FADE);if(fade>=1)fading=0;}
 mat.color.setScalar(fade);
 if(playing&&cur&&!fading){elapsed+=dt;if(!renderer.xr.isPresenting&&!drag)yaw-=2*Math.PI*dt/DUR;if(elapsed>=DUR)go(step(1));}
 ui('vprog').style.width=(playing?Math.min(elapsed/DUR,1)*100:0)+'%';
 if(!renderer.xr.isPresenting){camera.rotation.set(0,0,0);camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;}
 renderer.render(scene,camera);});
window.render=()=>{if(P.length)labels();};
load().then(d=>{P=d;apply();show(P.find(p=>p.n===N)||P[0]);});apply();
