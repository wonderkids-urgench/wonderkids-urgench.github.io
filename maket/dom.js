// 3D-макет садика . Размеры здания по планам этажей (45,4 × 18,4 м, крыло 9,4 м), фасад и двор по визуализациям.
// Единица это метр: x вдоль фасада слева направо, z от здания к улице, фасад смотрит в +z.
import * as T from '../site/three.min.js';
import {RoomEnvironment} from '../site/RoomEnvironment.js';
import {inside} from './inside.js';
import {textures,unwrap,WOOD,makeSky,makeRefl,makePost} from './real.js';
const $=s=>root.querySelector(s),root=document.getElementById('dom'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=matchMedia('(max-width:760px)').matches;
const V=(x,y,z)=>new T.Vector3(x,y,z),cl=(x,a,b)=>Math.min(b,Math.max(a,x));let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;

export function start(){
const stage=$('.dstage'),cv=stage.querySelector('canvas');let R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,powerPreference:'high-performance'})}catch{$('.ld').classList.add('off');$('.err').style.display='grid';return}
cv.addEventListener('webglcontextrestored',()=>location.reload());
R.setClearColor('#cfdde2',1);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
R.toneMapping=T.NoToneMapping;
const S=new T.Scene,cam=new T.PerspectiveCamera(32,1,1,700);
const pm=new T.PMREMGenerator(R);const envIn=pm.fromScene(new RoomEnvironment(),.04).texture,SKY=makeSky(),envOut=(()=>{const q=new T.Scene;q.add(SKY.me);const t=pm.fromScene(q,.02,1,600).texture;return t})();S.add(SKY.me);S.environment=envOut;S.environmentIntensity=.42;
const sky=new T.HemisphereLight('#dcecff','#cdb894',.7);S.add(sky);
const sun=new T.DirectionalLight('#fff0d6',2.35);sun.position.set(-20,46,70);sun.target.position.set(22,0,16);S.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.setScalar(phone?2048:4096);Object.assign(sun.shadow.camera,{left:-48,right:48,top:40,bottom:-40,near:1,far:150});sun.shadow.bias=-.0004;sun.shadow.normalBias=.06;

// ---- материалы и сборщик: всё одного цвета сливается в одну сетку
const M={};const m=(n,c,o)=>M[n]=new T.MeshStandardMaterial({color:c,roughness:.82,...o});
m('white','#f7f4ee');m('cream','#efdfc4');m('terra','#a2452f');m('green','#38765a');m('gdeep','#2d6a4e');m('olive','#8a9a66');m('taupe','#baa693');
m('plinth','#45454a',{roughness:.6});m('trim','#4d4f55');m('roof','#f2f0eb');m('grey','#b9bbbd',{roughness:.6});m('bar','#2a2d31',{roughness:.5});
m('steel','#c9ced2',{metalness:.75,roughness:.3});m('granite','#8d8a88',{roughness:.55});m('blue','#24408c',{roughness:.55});m('tile','#96463f',{roughness:.65});m('panel','#ece3cf');
m('lawn','#6f8f45',{roughness:1});m('curb','#4a4a4c');m('road','#54565c',{roughness:.95});m('line','#f4f4f0');m('sand','#e4c497');m('ring','#a9adb0',{metalness:.35,roughness:.42});
m('water','#7fc4dc',{roughness:.08,metalness:.1});m('trunk','#7b5b3f');m('wood','#e0bd8a',{roughness:.7});m('rail','#d9a35c');m('car1','#c8702c',{metalness:.35,roughness:.3});m('car2','#1f5a45',{metalness:.35,roughness:.3});m('tyre','#1d1d20');
m('blue2','#7fa9cc',{roughness:1});m('rub1','#d98a6c',{roughness:1});m('rub2','#e9c069',{roughness:1});
m('glass','#54748a',{roughness:.05,metalness:.3,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide,emissive:'#ffc873',emissiveIntensity:0,envMapIntensity:1.8});m('big','#7fa3b8',{roughness:.05,metalness:.3,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide,emissive:'#ffcf85',emissiveIntensity:0,envMapIntensity:2});
const GR={n:'o'},X=new T.Matrix4;let bag={};
const add=(k,g,mx)=>{g=g.index?g.toNonIndexed():g;if(mx)g.applyMatrix4(mx);k+='|'+GR.n;(bag[k]=bag[k]||[]).push(g)};
// процедурный инстансинг: образец собирается один раз, дальше только место, поворот и лёгкий разброс тона
const PR={};const inst=(key,fn,x,y,z,a=0,q=1)=>{if(!PR[key]){const sv=bag,gn=GR.n;bag={};GR.n='p';fn();PR[key]={bag,at:{}};bag=sv;GR.n=gn}(PR[key].at[GR.n]=PR[key].at[GR.n]||[]).push([x,y,z,a,q])};
const box=(k,x0,y0,z0,x1,y1,z1)=>{const g=new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);add(k,g)};
const cyl=(k,x,y0,z,r,h,n=16,r2=r)=>{const g=new T.CylinderGeometry(r2,r,h,n);g.translate(x,y0+h/2,z);add(k,g)};
const rod=(k,a,b,r=.035)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r,r,d.length(),7);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);add(k,g)};
const flat=(k,sh,y,h)=>{const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:20});g.rotateX(Math.PI/2);g.translate(0,y+h,0);add(k,g)};// контур в координатах x,z
// стена как лист: u вдоль, y вверх, n наружу
const face=(o,u,n)=>new T.Matrix4().makeBasis(u,V(0,1,0),n).setPosition(o);
let CS=12;const ex=(k,f,sh,off,d,b=.05)=>{const g=new T.ExtrudeGeometry(sh,{depth:Math.max(.01,d-b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:CS});g.translate(0,0,off);add(k,g,f)};
const fbox=(k,f,u0,y0,u1,y1,n0,n1)=>{const g=new T.BoxGeometry(u1-u0,y1-y0,n1-n0);g.translate((u0+u1)/2,(y0+y1)/2,(n0+n1)/2);add(k,g,f)};
const rr=(P,a,b,c,d,r)=>{r=Math.min(r,(c-a)/2,(d-b)/2);P.moveTo(a+r,b);P.lineTo(c-r,b);P.absarc(c-r,b+r,r,-Math.PI/2,0);P.lineTo(c,d-r);P.absarc(c-r,d-r,r,0,Math.PI/2);P.lineTo(a+r,d);P.absarc(a+r,d-r,r,Math.PI/2,Math.PI);P.lineTo(a,b+r);P.absarc(a+r,b+r,r,Math.PI,1.5*Math.PI);return P};
const rect=(P,a,b,c,d)=>{P.moveTo(a,b);P.lineTo(c,b);P.lineTo(c,d);P.lineTo(a,d);P.lineTo(a,b);return P};
const win=(f,u,y,w,h,n=.02)=>{fbox('glass',f,u,y,u+w,y+h,n-.03,n+.03);const t=.07;fbox('bar',f,u,y,u+t,y+h,n,n+.1);fbox('bar',f,u+w-t,y,u+w,y+h,n,n+.1);fbox('bar',f,u,y,u+w,y+t,n,n+.1);fbox('bar',f,u,y+h-t,u+w,y+h,n,n+.1);fbox('bar',f,u+w*.5-t/2,y,u+w*.5+t/2,y+h,n,n+.09)};
// цветная рамка: утопленная плашка с проёмами и выпуклый борт
const frame=(k,f,u0,y0,u1,y1,wins,r=.42,rim=.2,o=0)=>{const p=rr(new T.Shape,u0,y0,u1,y1,r);wins.forEach(w=>{p.holes.push(rect(new T.Path,w[0],w[1],w[0]+w[2],w[1]+w[3]));win(f,...w,o+.02)});ex(k,f,p,o,.16,0);
 const q=rr(new T.Shape,u0,y0,u1,y1,r);q.holes.push(rr(new T.Path,u0+rim,y0+rim,u1-rim,y1-rim,Math.max(.12,r-rim*.6)));ex(k,f,q,o,.34,.05)};
// кремовая лента: поднимается от цоколя и плавно ложится вдоль стены
const ribbon=(f,a,e,H,w,Rr,y0=.6,d=.42)=>{const s=Math.sign(e-a),r=Rr-w*.75,p=new T.Shape;p.moveTo(a,y0);p.lineTo(a,H-Rr);p.bezierCurveTo(a,H-Rr*.42,a+s*Rr*.42,H,a+s*Rr,H);p.lineTo(e,H);p.lineTo(e,H-w);p.lineTo(a+s*(w+r),H-w);p.bezierCurveTo(a+s*(w+r*.42),H-w,a+s*w,H-w-r*.58,a+s*w,H-w-r);p.lineTo(a+s*w,y0);p.lineTo(a,y0);ex('cream',f,p,0,d,.06)};

// терракота между краем стены и лентой
const back=(f,o,a,e,H,w,Rr,top)=>{const s=Math.sign(e-a),i=a+s*w/2,h=H-w/2,R=Rr-w/2,p=new T.Shape;p.moveTo(o,.7);p.lineTo(i,.7);p.lineTo(i,h-R);p.bezierCurveTo(i,h-R*.42,i+s*R*.42,h,i+s*R,h);p.lineTo(e,h);p.lineTo(e,top);p.lineTo(o,top);p.lineTo(o,.7);[[F,12.8],[F,22.4],[G,36.9]].forEach(([g,u])=>g===f&&u>Math.min(o,i)&&u<Math.max(o,i)&&[L1,L2].forEach(y=>p.holes.push(rect(new T.Path,u,y,u+W,y+HH))));ex('terra',f,p,0,.14,0)};
// ---- стены с проёмами. ops это окна и двери: ax 'z' стена вдоль x при z=c, ax 'x' стена вдоль z при x=c
const ops=[],COL=[];const col=(x0,x1,z0,z1,y0,y1)=>COL.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1),y0,y1]);
const cutw=(ax,c,a,b,y0,y1,fn)=>{const os=ops.filter(o=>o.ax===ax&&Math.abs(o.c-c)<.45&&o.b>a+.01&&o.a<b-.01&&o.y1>y0&&o.y0<y1),q=[a,b];os.forEach(o=>q.push(Math.max(a,o.a),Math.min(b,o.b)));q.sort((i,j)=>i-j);
 for(let i=0;i<q.length-1;i++){const u=q[i],v=q[i+1];if(v-u<.005)continue;let y=y0;os.filter(o=>o.a<=u+.004&&o.b>=v-.004).sort((i,j)=>i.y0-j.y0).forEach(o=>{if(o.y0-y>.01)fn(u,v,y,o.y0);y=Math.max(y,o.y1)});if(y1-y>.01)fn(u,v,y,y1)}return os};
// у соседних кусков одной стены торцы не нужны: на стыке они мелькают светлой ниткой
const trim=(k,ax,lo,hi)=>{const l=bag[k+'|'+GR.n],g=l[l.length-1],p=g.attributes.position.array,n=g.attributes.normal.array,P2=[],N2=[];for(let i=0;i<p.length;i+=9){if(typeof lo==='number'?n[i+ax]*lo<.5:Math.abs(n[i+ax])>.5||(lo&&n[i+1]<-.5)||(hi&&n[i+1]>.5))continue;for(let j=i;j<i+9;j++){P2.push(p[j]);N2.push(n[j])}}const o=new T.BufferGeometry;o.setAttribute('position',new T.Float32BufferAttribute(P2,3));o.setAttribute('normal',new T.Float32BufferAttribute(N2,3));l[l.length-1]=o};
const wall=(k,ax,c,a,b,y0,y1,t)=>{const h=t/2,e=.004,jamb=(u,s,p,q)=>{const w=u-s*.02,l=Math.min(u,w),r=Math.max(u,w);ax==='z'?box(k,l,p,c-h,r,q,c+h):box(k,c-h,p,l,c+h,q,r);trim(k,ax==='z'?0:2,s)};cutw(ax,c,a,b,y0,y1,(u,v,p,q)=>{if(ax==='z'){box(k,u-e,p-e,c-h,v+e,q+e,c+h);trim(k,0);if(u<=a+.001)jamb(u-e,-1,p,q);if(v>=b-.001)jamb(v+e,1,p,q);col(u,v,c-h,c+h,p,q)}else{box(k,c-h,p-e,u-e,c+h,q+e,v+e);trim(k,2);if(u<=a+.001)jamb(u-e,-1,p,q);if(v>=b-.001)jamb(v+e,1,p,q);col(c-h,c+h,u,v,p,q)}}).forEach(o=>{const p=Math.max(y0,o.y0),q=Math.min(y1,o.y1);if(o.a>a)jamb(o.a+e,1,p,q);if(o.b<b)jamb(o.b-e,-1,p,q);if(o.shut)ax==='z'?col(o.a,o.b,c-h,c+h,o.y0,o.y1):col(c-h,c+h,o.a,o.b,o.y0,o.y1)})};
// ---- здание
const P=.9,L1=1.8,L2=5.1,W=1.2,HH=1.75,ZF=18.4,ZW=23.2,XW=36,XE=45.4,TOP=8.7,TW=9.5;
box('plinth',-.08,0,-.08,XW,P-.1,ZF+.08);box('plinth',XW-.08,0,-.08,XE+.08,P-.1,ZW+.08);
const wo=(ax,c,l,y,w=W,h=HH)=>l.forEach(a=>ops.push({ax,c,a,b:a+w,y0:y,y1:y+h,shut:1})),XC=18.5;
wo('z',18.2,[.9,2.8,5.4,7.3,10.4,12.8,22.4,24.8,27.9,29.8,33.35],L1);wo('z',18.2,[.9,2.8,5.4,7.3,10.4,12.8,22.4,24.8,27.9,29.8,33.35],L2);wo('z',23,[36.9,40.4,42.8],L1);wo('z',23,[36.9,40.4,42.8],L2);
wo('x',45.2,[21.1,18.95,15.85,13.45,9.25],L1);wo('x',45.2,[21.1,18.95],L2);wo('x',45.2,[6.8],L2,1.05);wo('x',45.2,[13.45],4.2,1.2,2.2);wo('x',.2,[8.45],L2);
wo('z',.2,[1.9,10.4,12.8,24.8,29.8,32.4,34.3,37,39.5,41.5],L1);wo('z',.2,[15.8,19.8],L1,.8);wo('z',.2,[22.4],L1,.6);wo('z',.2,[1.9,10.4,12.8,22.4,24.8,29.8,40.1,43],L2);wo('z',.2,[15.8,19.8],L2,.8);wo('z',.2,[32.7],L2,.6);
ops.push({ax:'x',c:.2,a:8.45,b:9.85,y0:P,y1:3.1},{ax:'z',c:18.2,a:17,b:20,y0:P,y1:3.7},{ax:'z',c:18.2,a:XC-2.2,b:XC+2.2,y0:4.85,y1:7.3,shut:1});
wall('white','z',ZF-.2,0,XW,.7,TOP,.4);wall('white','z',.2,0,XE,.7,TW-.8,.4);wall('white','x',.2,.4,ZF-.4,.7,TOP,.4);wall('white','x',XE-.2,.4,ZW-.4,.7,TW,.4);wall('white','z',ZW-.2,XW,XE,.7,TW,.4);wall('white','x',XW+.2,ZF-.4,ZW-.4,.7,TW,.4);
box('white',.3,7.4,.3,XW,TOP,ZF-.3);box('white',XW,7.4,.3,XE-.3,TW,ZW-.3);
const roof=(x0,z0,x1,z1,y,h,o,skip)=>{const sh=rect(new T.Shape,x0-o,z0-o,x1+(skip?0:o),z1+o);sh.holes.push(rect(new T.Path,x0+.1,z0+.1,x1-.1,z1-.1));flat('cream',sh,y,h);const t=rect(new T.Shape,x0-o-.05,z0-o-.05,x1+(skip?0:o+.05),z1+o+.05);t.holes.push(rect(new T.Path,x0+.02,z0+.02,x1-.02,z1-.02));flat('trim',t,y+h,.09);box('roof',x0,y,z0,x1,y+h-.35,z1)};
roof(0,0,XW,ZF,TOP,.85,.5,true);roof(XW,0,XE,ZW,TW,1.05,.55);
// вентиляция на крыше, чтобы сверху не было пусто
[[6,5],[13,11],[26,5],[31,12],[41,8],[41,15]].forEach(([x,z],i)=>{const y=i>3?TW+.7:TOP+.5;box('grey',x-.8,y,z-.6,x+.8,y+.9,z+.6);cyl('trim',x+1.5,y,z,.22,.9,12);cyl('trim',x+1.5,y+.9,z,.32,.12,12)});

const F=face(V(0,0,ZF),V(1,0,0),V(0,0,1)),G=face(V(0,0,ZW),V(1,0,0),V(0,0,1)),E=face(V(XE,0,ZW),V(0,0,-1),V(1,0,0)),Q=face(V(0,0,0),V(0,0,1),V(-1,0,0)),N=face(V(XE,0,0),V(-1,0,0),V(0,0,-1)),I=face(V(XW,0,ZF),V(0,0,1),V(-1,0,0));
// главный фасад справа от входа
back(F,21.9,23.93,XW,8.05,.56,1.9,TOP);ribbon(F,23.93,XW,8.05,.56,1.9);
frame('terra',F,22.12,L2-.32,23.88,L2+HH+.32,[[22.4,L2,W,HH]],.4,.18,.14);frame('terra',F,22.12,L1-.32,23.88,L1+HH+.32,[[22.4,L1,W,HH]],.4,.18,.14);
frame('olive',F,24.52,L2-.4,29.4,L2+HH+.42,[[24.8,L2,W,HH],[27.9,L2,W,HH]],.5);frame('green',F,29.5,L2-.4,31.35,L2+HH+.42,[[29.8,L2,W,HH]],.5);
frame('green',F,33,L1-.4,34.9,L2+HH+.42,[[33.35,L1,W,HH],[33.35,L2,W,HH]],.5);frame('green',F,24.52,L1-.4,26.35,L1+HH+.42,[[24.8,L1,W,HH]],.5);frame('green',F,27.55,L1-.4,31.35,L1+HH+.42,[[27.9,L1,W,HH],[29.8,L1,W,HH]],.5);
back(F,15.2,12.5,-.06,8.05,.56,1.9,TOP);ribbon(F,12.5,-.06,8.05,.56,1.9);
frame('terra',F,12.54,L2-.32,14.3,L2+HH+.32,[[12.8,L2,W,HH]],.4,.18,.14);frame('terra',F,12.54,L1-.32,14.3,L1+HH+.32,[[12.8,L1,W,HH]],.4,.18,.14);
frame('olive',F,6.95,L2-.4,11.9,L2+HH+.42,[[7.3,L2,W,HH],[10.4,L2,W,HH]],.5);frame('green',F,5.05,L2-.4,6.85,L2+HH+.42,[[5.4,L2,W,HH]],.5);frame('green',F,.55,L1-.4,2.4,L2+HH+.42,[[.9,L1,W,HH],[.9,L2,W,HH]],.5);frame('green',F,2.48,L2-.4,4.35,L2+HH+.42,[[2.8,L2,W,HH]],.5);
frame('green',F,10.05,L1-.4,11.9,L1+HH+.42,[[10.4,L1,W,HH]],.5);frame('olive',F,5.05,L1-.4,8.85,L1+HH+.42,[[5.4,L1,W,HH],[7.3,L1,W,HH]],.5);frame('olive',F,2.48,L1-.4,4.35,L1+HH+.42,[[2.8,L1,W,HH]],.5);
// крыло
back(G,XW-.14,39.05,XE,8.65,.85,2.1,TW);back(I,ZW-ZF+.14,2.6,0,8.05,.56,1.7,TW);fbox('terra',E,0,8.2,ZW,TW,0,.14);
ribbon(I,2.6,0,8.05,.56,1.7);ribbon(G,39.05,XE+.06,8.65,.85,2.1);fbox('cream',E,-.42,7.8,ZW,8.65,0,.42);
frame('taupe',G,36.55,L1-.45,38.45,L2+HH+.45,[[36.9,L1,W,HH],[36.9,L2,W,HH]],.55,.2,.14);
frame('green',G,40.05,L1-.4,41.95,L2+HH+.42,[[40.4,L1,W,HH],[40.4,L2,W,HH]],.5);
{// зелёный угол обнимает угол здания на втором этаже и спускается ножкой
 const p=new T.Shape,y1=L2+HH+.45;p.moveTo(42.45,L1-.4);p.lineTo(44.35,L1-.4);p.lineTo(44.35,L2-.75);p.lineTo(XE+.02,L2-.75);p.lineTo(XE+.02,y1);p.lineTo(42.85,y1);p.quadraticCurveTo(42.45,y1,42.45,y1-.4);p.lineTo(42.45,L1-.4);[[L1],[L2]].forEach(([y])=>{p.holes.push(rect(new T.Path,42.8,y,42.8+W,y+HH));win(G,42.8,y,W,HH)});ex('green',G,p,0,.3,0);
 const q=new T.Shape;q.moveTo(-.3,L2-.75);q.lineTo(4.3,L2-.75);q.quadraticCurveTo(4.7,L2-.75,4.7,L2-.35);q.lineTo(4.7,y1-.4);q.quadraticCurveTo(4.7,y1,4.3,y1);q.lineTo(-.3,y1);q.lineTo(-.3,L2-.75);[.9,3.05].forEach(u=>{q.holes.push(rect(new T.Path,u,L2,u+W,L2+HH));win(E,u,L2,W,HH)});ex('green',E,q,0,.3,0)}
frame('olive',E,.55,L1-.4,4.6,L1+HH+.42,[[.9,L1,W,HH],[3.05,L1,W,HH]],.5);
[[6.15,'green'],[8.55,'terra'],[12.75,'olive']].forEach(([u,k])=>frame(k,E,u-.35,L1-.4,u+W+.35,L1+HH+.42,[[u,L1,W,HH]],.5));frame('green',E,15,L2-.4,16.75,L2+HH+.42,[[15.35,L2,1.05,HH]],.5);
// боковая и задняя стены: окна по чертежу, цвета спокойные
fbox('terra',Q,0,7.6,ZF,TOP,0,.14);fbox('cream',Q,-.06,7.5,ZF+.42,8.05,0,.42);fbox('terra',N,0,8.2,9.4,TW,0,.14);fbox('cream',N,-.42,7.8,9.4,8.65,0,.42);fbox('terra',N,9.4,7.6,XE,TOP,0,.14);fbox('cream',N,9.4,7.5,XE+.42,8.05,0,.42);
frame('green',Q,8.1,L2-.4,10,L2+HH+.42,[[8.45,L2,W,HH]],.5);box('gdeep',-1.3,P,8.36,-.12,3.08,8.43);box('steel',-1.2,1.85,8.43,-1.16,2.15,8.5);col(-1.3,-.12,8.34,8.44,P,3.1);fbox('bar',Q,8.35,P,8.45,3.2,0,.12);fbox('bar',Q,9.85,P,9.95,3.2,0,.12);fbox('bar',Q,8.35,3.1,9.95,3.2,0,.12);fbox('granite',Q,8,0,10.3,P,0,1.2);[1,2,3,4].forEach(i=>fbox('granite',Q,8,0,10.3,P-i*.18,1.2+(i-1)*.3,1.2+i*.3));
{const nf=(l,y,o=0)=>l.forEach(([x,w,k],i)=>{const u=XE-x-w,g=Math.min(.33,w*.28);frame(k,N,u-g,y-.4,u+w+g,y+HH+.42,[[u,y,w,HH]],.45,.18)}),k=['green','olive','terra','green','olive'];
 nf([[1.9,W],[10.4,W],[12.8,W],[15.8,.8],[19.8,.8],[22.4,.6],[24.8,W],[29.8,W],[32.4,W],[34.3,W],[37,W],[39.5,W],[41.5,W]].map((a,i)=>[...a,k[i%5]]),L1);nf([[1.9,W],[10.4,W],[12.8,W],[15.8,.8],[19.8,.8],[22.4,W],[24.8,W],[29.8,W],[32.7,.6],[40.1,W],[43,W]].map((a,i)=>[...a,k[(i+1)%5]]),L2);
 fbox('gdeep',N,XE-44.5,P,XE-43.8,3,0,.08);fbox('granite',N,XE-44.8,0,XE-43.5,P,0,1);fbox('granite',N,XE-44.8,0,XE-43.5,.45,1,1.4)}

// ---- портал: прямоугольный, с окном и ушками
{CS=20;const c=XC,p=rr(new T.Shape,c-3.45,.6,c+3.45,11.3,.28),hw=2.35;p.holes.push(rr(new T.Path,c-hw,4.3,c+hw,8.6,.4));p.holes.push(rect(new T.Path,17,P,20,3.7));
 ex('cream',F,p,0,1.05,.1);fbox('cream',F,c-3.35,TOP,c+3.35,11.2,-.7,.02);{const q=rr(new T.Shape,c-hw,4.3,c+hw,8.6,.4);q.holes.push(rr(new T.Path,c-hw+.16,4.46,c+hw-.16,8.44,.28));ex('grey',F,q,.02,.95,0)}
 fbox('big',F,c-hw+.1,4.4,c+hw-.1,8.5,.12,.16);fbox('bar',F,c-hw+.1,7.3,c+hw-.1,8.5,.02,.06);[-1.1,0,1.1].forEach(d=>fbox('bar',F,c+d-.03,4.45,c+d+.03,8.45,.16,.24));[5.4,6.4,7.4].forEach(y=>fbox('bar',F,c-hw+.15,y-.03,c+hw-.15,y+.03,.16,.24));
 fbox('trim',F,c-3.5,11.3,c+3.5,11.4,-.75,1.1);
 // уши зайчика из знака W
 const ear=(x,y,h,w,rot,k)=>{const mk=s=>{const e=new T.Shape;e.moveTo(0,0);e.bezierCurveTo(-w*s*.75,h*s*.25,-w*s*.8,h*s,0,h*s);e.bezierCurveTo(w*s*.8,h*s,w*s*.75,h*s*.25,0,0);return e};const mx=n=>F.clone().multiply(new T.Matrix4().makeTranslation(x,y,n)).multiply(new T.Matrix4().makeRotationZ(rot));
  ex('cream',mx(.1),mk(1),0,.75,.12);const s=mk(.62),g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelOffset:-.03,curveSegments:16});g.translate(0,h*.2,.8);add(k,g,mx(.1))};
 ear(c-.55,11.2,3.3,1.3,.16,'gdeep');ear(c+.55,11.2,3.1,1.3,-.3,'gdeep');
 // тамбур и крыльцо
 const o=2.75,tn=new T.Shape;tn.moveTo(c-o,P);tn.lineTo(c-o-.25,4.45);tn.lineTo(c+o+.25,4.45);tn.lineTo(c+o,P);tn.lineTo(c-o,P);const h=new T.Path;h.moveTo(c-2.15,P);h.lineTo(c-2.3,3.85);h.lineTo(c+2.3,3.85);h.lineTo(c+2.15,P);h.lineTo(c-2.15,P);tn.holes.push(h);
 ex('white',F,tn,1,2.4,0);ex('terra',F,tn,3.4,.32,.06);const s2=tn.clone();
 fbox('big',F,c-2.2,P,c-.95,3.86,1.7,1.75);fbox('big',F,c+.95,P,c+2.2,3.86,1.7,1.75);fbox('big',F,c-.95,3.13,c+.95,3.86,1.7,1.75);[-2.15,-.97,.97,2.1].forEach(d=>fbox('bar',F,c+d-.04,P,c+d+.04,3.86,1.75,1.83));fbox('bar',F,c-2.2,3.05,c+2.2,3.13,1.75,1.83);[-1.12,1.12].forEach(d=>fbox('steel',F,c+d-.025,1.7,c+d+.025,2.5,1.85,1.92));col(c-2.4,c-.95,ZF+1.65,ZF+1.8,P,4);col(c+.95,c+2.4,ZF+1.65,ZF+1.8,P,4);[-1,1].forEach(d=>{col(c+d*2.2,c+d*3,ZF,ZF+3.7,0,4.4);col(c+d*2.7,c+d*2.95,ZF+3.7,ZF+6.3,0,1.9)});
 fbox('granite',F,c-2.95,0,c+2.95,P,0,4.6);for(let i=0;i<5;i++)fbox('granite',F,c-2.95,0,c+2.95,P-(i+1)*.15,4.6+i*.34,4.6+(i+1)*.34);
 [-2.75,2.75].forEach(d=>{const x=c+d,z=ZF;[[3.9,P],[4.6,P],[6.2,.15]].forEach(([n,y])=>rod('steel',V(x,y,z+n),V(x,y+.95,z+n)));[.95,.5].forEach(e=>{rod('steel',V(x,P+e,z+3.9),V(x,P+e,z+4.6));rod('steel',V(x,P+e,z+4.6),V(x,.15+e,z+6.2))})});
}
CS=16;
// ---- пожарная лестница с вертикальными рейками на торце крыла
{const x0=XE+.35,x1=XE+1.75,zt=15.6;box('steel',x0-.35,4.1,zt-2.2,x1,4.2,zt);for(let i=0;i<22;i++)box('trim',x0,4.05-i*.187,zt-2.4-i*.27-.02,x1,4.1-i*.187,zt-2.1-i*.27);
 [x0,x1].forEach(x=>{rod('rail',V(x,5.2,zt-2.2),V(x,1.1,zt-8.1),.05);rod('trim',V(x,4.1,zt-2.2),V(x,0,zt-8.1),.07);for(let i=0;i<6;i++)rod('rail',V(x,4.1-i*.75,zt-2.2-i*1.08),V(x,5.2-i*.75,zt-2.2-i*1.08),.025)});rod('rail',V(x1,5.2,zt),V(x1,5.2,zt-2.2),.05);rod('rail',V(x0,5.2,zt),V(x1,5.2,zt),.05);[[x1,zt],[x1,zt-2.1]].forEach(([x,z])=>box('trim',x-.07,0,z-.07,x+.07,4.1,z+.07));
 for(let i=0;i<17;i++){const z=zt+.2-i*.52;box(['cream','olive','cream','terra'][i%4],x1+.12,.05,z-.05,x1+.24,8.2,z+.05)}
 win(E,8.55,4.2,W,2.2)}

// ---- участок на подставке, как настоящий макет
const X0=-13,X1=57,Z0=-9,Z1=47,ZG=33.2;
flat('wood',rr(new T.Shape,X0-.9,Z0-.9,X1+.9,Z1+.9,3.4),-1.9,1.5);flat('lawn',rr(new T.Shape,X0,Z0,X1,Z1,2.6),-.4,.4);
const LWN=[];const pave=(sh,y)=>{const g=new T.ShapeGeometry(sh,20);g.rotateX(-Math.PI/2);g.scale(1,1,-1);const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}g.computeVertexNormals();const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/2.4,p.getZ(i)/2.4);const me=new T.Mesh(g,PV);me.position.y=y;me.receiveShadow=true;S.add(me)};
let texOK=false;const TX=textures(R,()=>{texOK=true;need=true});const PV=TX.dress(new T.MeshStandardMaterial,'pave');const LM=TX.dress(new T.MeshStandardMaterial,'lam',{n:.6});LM.color.setRGB(1.3,1.42,1.6);
pave(rect(new T.Shape,-8.6,-5.8,52.6,ZG),.03);pave(rect(new T.Shape,X0,ZG+.5,X1,ZG+2.7),.04);
box('road',X0,0,ZG+4.2,X1,.05,Z1-1.2);box('curb',X0,0,ZG+4,X1,.16,ZG+4.2);
for(let i=0;i<22;i++)box('line',X0+3+i*2.9,.05,ZG+4.6,X0+3.12+i*2.9,.07,ZG+8.6);for(let i=0;i<10;i++)box('line',X0+3+i*7,.05,Z1-3.2,X0+6.5+i*7,.07,Z1-3.05);
for(let i=0;i<6;i++)box('line',-3.6+i*1.1,.05,ZG+8.9,-3+i*1.1,.07,Z1-3.6);
// у левого края двора: две прачечные и котельная, одна к одной
const LAB=[];{const x0=-8.35,x1=-4.1,d=4.5;['Прачечная 1','Прачечная 2','Котельная'].forEach((n,i)=>{const z=1.45+i*d,H=i<2?3.5:3.9,f=face(V(x1,0,z+d),V(0,0,-1),V(1,0,0)),k=['green','olive','terra'][i];
 box('plinth',x0-.05,0,z,x1+.05,.35,z+d);box('white',x0,.35,z,x1,H,z+d);const c=rect(new T.Shape,x0-.2,z-(i?0:.2),x1+.3,z+d+(i===2?.2:0));flat('cream',c,H,.45);flat('trim',rect(new T.Shape,x0-.24,z-(i?0:.24),x1+.34,z+d+(i===2?.24:0)),H+.45,.07);
 const p=rr(new T.Shape,.45,.35,4.05,H-.75,.4);p.holes.push(rect(new T.Path,.8,.36,1.75,2.45));p.holes.push(rect(new T.Path,2.3,1.2,3.7,2.45));ex(k,f,p,0,.2,.04);fbox('gdeep',f,.8,.35,1.75,2.45,0,.06);fbox('steel',f,1.55,1.3,1.62,1.5,.06,.14);fbox('bar',f,2.3,1.2,3.7,2.45,0,.02);win(f,2.3,1.2,1.4,1.25,.04);fbox('granite',f,.6,0,1.95,.18,0,.8);LAB.push([n,x1+.22,H-.42,z+d/2]);col(x0,x1,z,z+d,0,4)});
 [[-7.2,13.05],[-6.4,13.05]].forEach(([x,z],i)=>{cyl('steel',x,4.3,z,.17,2.6-i*.7,18);cyl('trim',x,6.9-i*.7,z,.26,.12,18)});box('grey',-7.6,4.02,7.65,-6.4,4.7,8.65);box('grey',-7.6,4.02,3.25,-6.4,4.7,4.25)}
// игровая зона справа, у пожарной лестницы: мягкое покрытие EPDM
{const f=rr(new T.Shape,45.55,-5.3,52.35,24.6,1);flat('rub1',f,.03,.05);const bl=(k,x,z,a,b,h=.02)=>{const c=new T.Shape;c.absellipse(x,z,a,b,0,6.2831);flat(k,c,.08,h)};bl('rub2',50.2,20.6,1.7,2.6);bl('gdeep',50.3,11.8,1.7,2.9);bl('blue2',50.1,3.2,1.8,2.7);bl('rub2',49.4,-2.6,2.3,1.6);bl('rub1',50.3,11.8,.8,1.5,.025);
 // городок с горкой
 const X=50.9,Z=11;[[X-.7,Z-.7],[X+.7,Z-.7],[X-.7,Z+.7],[X+.7,Z+.7]].forEach(([x,z])=>{box('rail',x-.06,.08,z-.06,x+.06,2.7,z+.06);col(x-.1,x+.1,z-.1,z+.1,0,2)});box('wood',X-.75,1.25,Z-.75,X+.75,1.33,Z+.75);box('gdeep',X+.7,1.33,Z-.7,X+.76,1.95,Z+.7);box('car1',X-.76,1.33,Z-.7,X-.7,1.95,Z+.7);{const g=new T.ConeGeometry(1.3,.8,4);g.rotateY(Math.PI/4);g.translate(X,3.1,Z);add('terra',g)}
 [-.32,.32].forEach(d=>rod('rub2',V(X+d,1.45,Z+.75),V(X+d,.22,Z+3.1),.06));{const g=new T.BoxGeometry(.6,.05,2.65);g.rotateX(.483);g.translate(X,.75,Z+1.95);add('rub2',g)}for(let i=0;i<5;i++)rod('wood',V(X-.35,.3+i*.24,Z-.78-(.5-i*.1)),V(X+.35,.3+i*.24,Z-.78-(.5-i*.1)),.03);[-.35,.35].forEach(d=>rod('rail',V(X+d,.08,Z-1.35),V(X+d,1.4,Z-.75),.04));
 // качели
 [1.3,5.1].forEach(z=>{rod('blue',V(49.3,.05,z),V(50.3,2.4,z),.06);rod('blue',V(51.3,.05,z),V(50.3,2.4,z),.06)});rod('blue',V(50.3,2.4,1.3),V(50.3,2.4,5.1),.07);[2.4,4].forEach(z=>{[-.25,.25].forEach(d=>rod('bar',V(50.3,2.4,z+d),V(50.3,.6,z+d),.015));box('rub2',50.1,.55,z-.32,50.5,.6,z+.32)});
 // песочница, балансир, пружинки
 {const x=50.2,z=20.6;box('wood',x-1.1,.1,z-1.1,x+1.1,.32,z-.95);box('wood',x-1.1,.1,z+.95,x+1.1,.32,z+1.1);box('wood',x-1.1,.1,z-1.1,x-.95,.32,z+1.1);box('wood',x+.95,.1,z-1.1,x+1.1,.32,z+1.1);box('sand',x-.95,.1,z-.95,x+.95,.24,z+.95);col(x-1.1,x+1.1,z-1.1,z+1.1,0,.6)}
 [[48.4,-2.4,'car1'],[49.6,-3,'gdeep'],[50.8,-2.2,'blue']].forEach(([x,z,k])=>{cyl('steel',x,.08,z,.1,.35,12);const g=new T.SphereGeometry(.34,18,12);g.scale(.55,.8,1.15);g.translate(x,.68,z);add(k,g);const h=new T.SphereGeometry(.17,14,10);h.translate(x,.98,z+.3);add(k,h);[-.08,.08].forEach(d=>rod(k,V(x+d,1.08,z+.28),V(x+d*1.6,1.36,z+.22),.035))});
 cyl('steel',49.2,.08,16.4,.09,.42,12);{const g=new T.BoxGeometry(.22,.07,2.6);g.rotateX(.13);g.translate(49.2,.53,16.4);add('car1',g)}[[-1.1,.72],[1.1,.44]].forEach(([d,y])=>rod('bar',V(49,y+.1,16.4+d),V(49.4,y+.1,16.4+d),.025))}
// газоны с плавным краем
const lawn=pts=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],0,p[1])),true,'catmullrom',.35).getPoints(90),s=new T.Shape(c.map(p=>new T.Vector2(p.x,p.z)));LWN.push(c);flat('lawn',s,.03,.16);for(let i=0;i<c.length-1;i++){const a=c[i],b=c[i+1],g=new T.BoxGeometry(a.distanceTo(b)+.05,.24,.18);g.rotateY(-Math.atan2(b.z-a.z,b.x-a.x));g.translate((a.x+b.x)/2,.12,(a.z+b.z)/2);add('curb',g)}};
lawn([[-7.8,21.5],[-2,20.4],[6,20.6],[8.6,21.8],[4,24.2],[1.6,27.6],[.4,31.8],[-7.6,32]]);lawn([[6.4,32],[5.8,28.4],[7,26],[8.4,26.8],[9,30],[12,32.2]]);lawn([[14.9,32.2],[17.6,30.2],[17,26.4],[18.4,25],[22,25.6],[21.8,32.2]]);
// фонтан
{const x=12.6,z=28.6;cyl('sand',x,.02,z,3.3,.1,48);{const g=new T.TorusGeometry(2.25,.24,12,56);g.rotateX(Math.PI/2);g.scale(1,1.7,1);g.translate(x,.42,z);add('sand',g)}cyl('water',x,.1,z,2.1,.42,48);const p=new T.Shape;p.absarc(0,0,1.6,-1.25,4.5,false);p.absarc(0,0,1.28,4.5,-1.25,true);const g=new T.ExtrudeGeometry(p,{depth:.85,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:60});g.translate(0,0,-.42);g.rotateY(.35);g.translate(x,2.05,z);add('ring',g);const w=new T.Mesh(new T.CircleGeometry(1.29,48),new T.MeshStandardMaterial({color:'#bfe6f3',transparent:true,opacity:.5,roughness:.15,side:T.DoubleSide,depthWrite:false}));w.rotation.y=.35;w.position.set(x,2.05,z);S.add(w)}
// шесть беседок
const gaz=(x,z)=>{const s=1.62;box('granite',x-s-.2,.02,z-s-.2,x+s+.2,.16,z+s+.2);[-1,1].forEach(a=>[-1,1].forEach(b=>box('blue',x+a*s-.09,.1,z+b*s-.09,x+a*s+.09,2.7,z+b*s+.09)));
 [-1,1].forEach(b=>{const f=face(V(x-s,0,z+b*s),V(1,0,0),V(0,0,1)),p=rect(new T.Shape,.1,.25,2*s-.1,1.05),h=new T.Path;if(b>0){h.absarc(.95,.65,.27,0,6.2831);p.holes.push(h);const h2=new T.Path;h2.absarc(2.3,.65,.2,0,6.2831);p.holes.push(h2)}else p.holes.push(rect(new T.Path,1.1,.25,2.15,1.05));ex(b>0?'blue':'panel',f,p,-.04,.08,0)});
 box('panel',x+s-.04,.25,z-s+.1,x+s+.04,1.05,z+s-.1);box('wood',x-s+.3,.5,z+s-.75,x+s-.3,.57,z+s-.35);box('wood',x-.7,.68,z-.45,x+.7,.75,z+.45);box('blue',x-.08,.1,z-.08,x+.08,.7,z+.08);
 const pyr=(r0,r1,y,h,k)=>{const g=new T.CylinderGeometry(r1*1.414,r0*1.414,h,4,1);g.rotateY(Math.PI/4);g.translate(x,y+h/2,z);add(k,g)};pyr(2.15,2.15,2.62,.14,'tile');pyr(2.1,.7,2.76,.95,'tile');pyr(.52,.52,3.7,.24,'panel');pyr(.85,.06,3.92,.45,'tile');
 [-1,1].forEach(a=>[-1,1].forEach(b=>rod('tile',V(x+a*2.1,2.78,z+b*2.1),V(x+a*.7,3.73,z+b*.7),.07)));for(let i=1;i<8;i++){const t=-2.1+i*.525,k=Math.max(Math.abs(t),.7),y=2.78+(2.1-k)/1.4*.95;[-1,1].forEach(a=>{rod('tile',V(x+t,2.78,z+a*2.1),V(x+t,y,z+a*k),.03);rod('tile',V(x+a*2.1,2.78,z+t),V(x+a*k,y,z+t),.03)})}};
for(let i=0;i<6;i++)inst('gaz',()=>gaz(0,0),24.6+i*5,0,30.2);
// забор: слева калитка с дорожкой к крыльцу
const fence=(ax,az,bx,bz)=>{const n=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/n,dz=(bz-az)/n,al=Math.abs(dx)>.5;[.35,1.95].forEach(y=>rod('bar',V(ax,y,az),V(bx,y,bz),.035));for(let s=0;s<=n;s+=phone?.42:.28)inst('fb',()=>box('bar',-.016,.2,-.016,.016,2.1,.016),ax+dx*s,0,az+dz*s);for(let s=0;s<=n+.01;s+=n/Math.max(1,Math.round(n/3.4)))box('bar',ax+dx*s-.06,0,az+dz*s-.06,ax+dx*s+.06,2.3,az+dz*s+.06);box('granite',ax-(al?0:.12),0,az-(al?.12:0),bx+(al?0:.12),.22,bz+(al?.12:0))};
fence(-8.6,ZG,1.4,ZG);fence(5.4,ZG,52.6,ZG);fence(-8.6,-5.8,-8.6,ZG);fence(52.6,-5.8,52.6,ZG);fence(-8.6,-5.8,52.6,-5.8);
[1.3,5.1].forEach(x=>box('cream',x,0,ZG-.25,x+.4,2.7,ZG+.25));box('gdeep',1.2,2.7,ZG-.3,5.6,3.1,ZG+.3);
// машины без марок
const car=(k,x,z)=>{const f=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(x-.9,0,z),s=new T.Shape;s.moveTo(-2.25,.4);s.lineTo(-2.3,.8);s.quadraticCurveTo(-2.3,.98,-2.05,1);s.lineTo(1.05,.98);s.quadraticCurveTo(1.9,.92,2.2,.76);s.quadraticCurveTo(2.35,.65,2.3,.4);s.lineTo(1.82,.4);s.absarc(1.4,.36,.42,.1,Math.PI-.1,false);s.lineTo(-.93,.4);s.absarc(-1.35,.36,.42,.1,Math.PI-.1,false);s.lineTo(-2.25,.4);ex(k,f,s,0,1.8,.08);
 const cab=(q,n0,n1,y,g)=>{const p=new T.Shape;p.moveTo(-1.75+g,.97);p.bezierCurveTo(-1.35,y,-1.1,y,-.75,y);p.lineTo(-.15,y);p.bezierCurveTo(.25,y,.6,1.2,1-g,.97);p.lineTo(-1.75+g,.97);ex(q,f,p,n0,n1,.06)};cab('bar',.14,1.52,1.42,0);cab(k,.24,1.32,1.47,.35);
 [-1.35,1.4].forEach(a=>[-.02,1.58].forEach(b=>{const c=new T.CylinderGeometry(.35,.35,.24,20);c.rotateX(Math.PI/2);c.translate(a,.36,b+.12);add('tyre',c,f);const d=new T.CylinderGeometry(.2,.2,.26,12);d.rotateX(Math.PI/2);d.translate(a,.36,b+.12);add('steel',d,f)}));[.2,1.3].forEach(b=>{fbox('line',f,2.2,.62,2.34,.74,b,b+.35);fbox('tile',f,-2.34,.72,-2.22,.86,b,b+.35)})};
car('car1',X0+13.2,ZG+6.6);car('car2',X0+19,ZG+6.6);car('white',X0+39.3,ZG+6.6);

// ---- деревья: листва из мелких листочков, нормали от центра кроны, поэтому свет ложится мягко
const crown=(n,sz,parts)=>{const p=[],q=[],a=V(),b=V(),c=V(),d=V();for(let i=0;i<n;i++){const[cx,cy,cz,r]=parts[i%parts.length],th=rnd()*6.283,ph=Math.acos(2*rnd()-1),k=r*(.62+.38*Math.sqrt(rnd()));d.set(Math.sin(ph)*Math.cos(th),Math.cos(ph)*.85,Math.sin(ph)*Math.sin(th));c.set(cx,cy,cz).addScaledVector(d,k);a.set(rnd()-.5,rnd()-.5,rnd()-.5).normalize();b.crossVectors(a,d).normalize();const s=sz*(.7+rnd()*.7),A=c.clone().addScaledVector(a,s),B=c.clone().addScaledVector(b,s*.6),C=c.clone().addScaledVector(a,-s),D=c.clone().addScaledVector(b,-s*.6);[A,B,C,A,C,D].forEach(v=>{p.push(v.x,v.y,v.z);q.push(d.x,d.y*.8+.35,d.z)})}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(q,3));return g};
const LF=new T.MeshStandardMaterial({color:'#fff',roughness:1,side:T.DoubleSide,envMapIntensity:.6});LF.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};
const plant=(geo,list,tk)=>{const me=new T.InstancedMesh(geo,LF,list.length),mx=new T.Matrix4;list.forEach(([x,z,s,c],i)=>{mx.compose(V(x,0,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),i*2.1),V(s,s*(.92+(i%3)*.08),s));me.setMatrixAt(i,mx);me.setColorAt(i,new T.Color(c));if(tk)cyl('trunk',x,0,z,.16*s*tk,3.4*s*Math.min(1,tk+.2),8,.08*s*tk)});me.castShadow=me.receiveShadow=true;S.add(me)};
const big=crown(phone?1500:3000,.23,[[0,4.6,0,1.7],[1.1,4.1,.4,1.2],[-1,4,.6,1.25],[.2,3.7,-1.1,1.2],[-.3,5.8,-.1,1.1]]),sm=crown(phone?300:520,.13,[[0,1.9,0,.62],[.3,1.5,.2,.45],[-.3,1.55,-.2,.45],[0,2.4,0,.38]]),bush=crown(phone?300:520,.11,[[0,.5,0,.62],[.45,.42,0,.45],[-.45,.42,0,.45]]);
const g1='#6f9145',g2='#5d8142',g3='#83a052';
plant(big,[[-5.4,25,1.05,g1],[-6,18.4,.85,g3],[-11,10,1.1,g2],[-11,-3,1,g3],[-10.9,22,1.15,g1],[4,-7.4,.95,g2],[18,-7.4,1.05,g1],[33,-7.4,1,g3],[48,-7.4,1.1,g2],[55,-3.5,1,g1],[55.2,26.8,1.05,'#a8433c'],[55.3,1.5,.8,g2],[-10.8,37,.95,g3]],1);
plant(sm,[[-1.6,22.2,1,g2],[4.6,22,1,g1],[-2.6,29.6,1.05,g1],[-6,30,1,g3],[7.2,28,1,g2],[8,31,1.05,g1],[18.4,27,1.1,g1],[20.4,28.6,1,g2],[19,31,1,g3],...[27.1,32.1,37.1,42.1,47.1].map((x,i)=>[x,27.4,1.05,[g1,g2,g3][i%3]])],.45);
plant(bush,[...[27.1,32.1,37.1,42.1,47.1,51.2].map((x,i)=>[x,32,1,[g2,g1][i%2]]),[2,20.1,.8,g1],[10.8,20,.8,g2],[25,20,.8,g1],[-7.4,-4.6,1.1,g2],[51.5,-4.6,1.1,g1]]);

// ---- трава и цветы: каждая кочка это экземпляр одной сетки, место выбирает генератор
{const inP=(c,x,z)=>{let k=false;for(let i=0,j=c.length-1;i<c.length;j=i++){const a=c[i],b=c[j];if((a.z>z)!==(b.z>z)&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)k=!k}return k};
 const p=[],n=[];for(let i=0;i<7;i++){const a=i*2.4,q=.03+.05*(i%3)/2,x=Math.cos(a)*q,z=Math.sin(a)*q,h=.1+.07*((i*5)%4)/3,w=.011,dx=Math.cos(a+1.57)*w,dz=Math.sin(a+1.57)*w,lx=Math.cos(a)*.06,lz=Math.sin(a)*.06;p.push(x-dx,0,z-dz,x+dx,0,z+dz,x+lx,h,z+lz);for(let j=0;j<3;j++)n.push(lx*2,1,lz*2)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));const at=[];const N=phone?9000:26000;let tr=0;while(at.length<N&&tr++<N*6){if(at.length<N*.52){const c=LWN[tr%5<3?0:tr%5===3?1:2],b=c.box||(c.box=c.reduce((q,v)=>[Math.min(q[0],v.x),Math.max(q[1],v.x),Math.min(q[2],v.z),Math.max(q[3],v.z)],[1e9,-1e9,1e9,-1e9])),x=b[0]+rnd()*(b[1]-b[0]),z=b[2]+rnd()*(b[3]-b[2]);if(inP(c,x,z))at.push([x,.18,z])}else{const x=X0+.4+rnd()*(X1-X0-.8),z=Z0+.4+rnd()*(ZG-Z0-.2);if(x<-8.9||x>52.95||z<-6.1)at.push([x,0,z])}}
 const me=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#fff',roughness:.9,side:T.DoubleSide,envMapIntensity:.5}),at.length),mx=new T.Matrix4,cc=new T.Color;at.forEach(([x,y,z],i)=>{const q=.8+rnd()*.9;mx.compose(V(x,y-.01,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),rnd()*6.28),V(q*1.3,q,q*1.3));me.setMatrixAt(i,mx);me.setColorAt(i,cc.setHSL(.235+rnd()*.05,.36+rnd()*.14,.33+rnd()*.15))});me.receiveShadow=true;S.add(me);
 const fg=[],fnn=[];for(let i=0;i<6;i++){const a=i*1.047,b=a+.8;fg.push(0,.2,0,Math.cos(b)*.05,.22,Math.sin(b)*.05,Math.cos(a)*.05,.22,Math.sin(a)*.05);for(let j=0;j<3;j++)fnn.push(0,1,0)}fg.push(-.004,0,0,.004,0,0,0,.2,0);fnn.push(0,1,0,0,1,0,0,1,0);const f=new T.BufferGeometry;f.setAttribute('position',new T.Float32BufferAttribute(fg,3));f.setAttribute('normal',new T.Float32BufferAttribute(fnn,3));const L=at.filter((a,i)=>a[1]>.1&&i%(phone?22:36)===0&&Math.sin(a[0]*1.1)*Math.cos(a[2]*.9)>-.1),fm=new T.InstancedMesh(f,new T.MeshStandardMaterial({color:'#fff',roughness:.8,side:T.DoubleSide}),L.length);L.forEach((a,i)=>{const q=.8+rnd()*.7;mx.compose(V(a[0],.17,a[2]),new T.Quaternion().setFromAxisAngle(V(0,1,0),i),V(q,q,q));fm.setMatrixAt(i,mx);fm.setColorAt(i,cc.set(['#f6f1e4','#f2c75c','#e08347','#d96a7c','#f6f1e4'][i%5]))});fm.receiveShadow=true;S.add(fm)}

// ---- слить и показать
const IN=new T.Group;S.add(IN);inside({T,V,box,cyl,rod,flat,fbox,face,ex,rr,rect,add,m,M,GR,ops,trim,wall,cutw,col,S,IN,P,phone,XC,inst,LM});TX.all(M);
const I1=new T.Group,I2=new T.Group;IN.add(I1,I2);const HOM=gn=>gn==='f1'?I1:gn==='f2'?I2:gn[0]==='f'?IN:S,NOC=['lawn','road','line','water','glass','big','shade','lampi'];
const merge=(k,gs)=>{let n=0;gs.forEach(g=>n+=g.attributes.position.count);const w=WOOD.has(k),p=new Float32Array(n*3),q=new Float32Array(n*3),u=new Float32Array(n*2),c=w?new Float32Array(n*3):null;let o=0;gs.forEach(g=>{unwrap(k,g);const l=g.attributes.position.count;p.set(g.attributes.position.array,o*3);q.set(g.attributes.normal.array,o*3);u.set(g.attributes.uv.array,o*2);if(w){const t=.9+rnd()*.13,v=.97+rnd()*.06;for(let i=o;i<o+l;i++){c[i*3]=t;c[i*3+1]=t*(v+1)/2;c[i*3+2]=t*v}}o+=l;g.dispose()});const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));g.setAttribute('uv',new T.BufferAttribute(u,2));if(w){g.setAttribute('color',new T.BufferAttribute(c,3));M[k].vertexColors=true}return g};
const put=(me,k,gn)=>{me.castShadow=!NOC.includes(k);me.receiveShadow=!['glass','big','shade','lampi'].includes(k);if(M[k].transparent)me.renderOrder=k==='shade'?1:3;HOM(gn).add(me)};
for(const kk of Object.keys(bag)){const[k,gn]=kk.split('|');put(new T.Mesh(merge(k,bag[kk]),M[k]),k,gn)}
{const mx=new T.Matrix4,up=V(0,1,0),cc=new T.Color;for(const key in PR){const pr=PR[key];for(const kk in pr.bag){const k=kk.split('|')[0],g=merge(k,pr.bag[kk]);for(const gn in pr.at){const l=pr.at[gn],me=new T.InstancedMesh(g,M[k],l.length);l.forEach(([x,y,z,a,q],i)=>{mx.compose(V(x,y,z),new T.Quaternion().setFromAxisAngle(up,a),V(q,q,q));me.setMatrixAt(i,mx);const t=.93+((i*37)%17)/16*.1;me.setColorAt(i,cc.setRGB(t,t,t))});put(me,k,gn)}}}}
// отражают пол всех видов, рисунок на полу и вода
const RF=makeRefl(R,S);RF.patch(LM,1.5,1);['fl','ter','stone','orng','lblue','yel','dblue','sagel'].forEach(k=>RF.patch(M[k],1.2,1));RF.patch(M.water,1.6,.5);
const POST=makePost(R,S,cam,sun);
// вывеска на портале
const sign=()=>{const c=document.createElement('canvas');c.width=1024;c.height=220;const x=c.getContext('2d');x.fillStyle='#284E43';x.font='600 168px Lora,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('Wonder Kids',512,116,1000);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const me=new T.Mesh(new T.PlaneGeometry(4.5,.97),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.7}));me.position.set(XC,9.95,ZF+1.065);me.userData.cut=1;S.add(me);need=true};
let need=true;(document.fonts?document.fonts.load('600 40px Lora').catch(()=>0):Promise.resolve()).then(sign);
const plate=(t,w,h,bg,fg)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,768,c.height);x.fillStyle=fg;x.font=`500 ${c.height*.6}px Jost,Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,384,c.height*.54,720);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:q,roughness:.8}))};
(document.fonts?document.fonts.load('500 40px Jost').catch(()=>0):Promise.resolve()).then(()=>{LAB.forEach(([t,x,y,z])=>{const p=plate(t,2.5,.42,'#284E43','#FBF6EA');p.position.set(x,y,z);p.rotation.y=Math.PI/2;S.add(p)});IN.userData.plates(plate);need=true});
const lamp=new T.PointLight('#ffc987',0,16,1.6);lamp.position.set(XC,3.3,ZF+3);const lamp2=new T.PointLight('#ffc987',0,26,1.5);lamp2.position.set(12.6,3.4,29);const lamp3=new T.PointLight('#ffd29a',0,30,1.5);lamp3.position.set(36,3.2,27.4);S.add(lamp,lamp2,lamp3);

// ---- камера: точки обзора, вращение пальцем и мышью, лёгкая инерция
const VW={play:[1.02,.5,.42,49,1,11],front:[-.36,.3,1,23,2.2,15],door:[-.3,.14,.46,18.5,5.2,18],yard:[.42,.4,.6,25,1,27],top:[-.5,1.02,1.08,22,0,17]};
const base=()=>{const a=cam.aspect;return a>1.5?82:a>1?94:Math.min(165,122/Math.max(.62,a))};
let c={y:-1.1,p:.42,d:1.25,x:21,h:3.2,z:14},t={...c},vy=0,vis=false,drag={},far=1,ev=0,evT=0,spin=!calm,W0=0,H0=0,last=0;
const go=(n,q)=>{if(walk){walk=false;root.classList.remove('walk');cam.fov=32;cam.near=1;cam.updateProjectionMatrix()}const v=n==='front'&&cam.aspect<.8?[-.82,.56,1.12,21,-3,18]:VW[n];let y=v[0];y+=Math.round((c.y-y)/6.2832)*6.2832;t={y,p:v[1],d:v[2],x:v[3],h:v[4],z:v[5]};vy=0;if(q||calm)c={...t};need=true;root.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===n))};
// качество подстраивается: если кадры тяжёлые, при движении выключаются дорогие эффекты, а в покое кадр дорисовывается полностью
const LV=[{pr:1.75,s:4,rf:.6,vol:1,ao:1},{pr:1.5,s:4,rf:.4,vol:1,ao:1},{pr:1.25,s:2,rf:0,vol:0,ao:1},{pr:1,s:2,rf:0,vol:0,ao:0}],ql0=new URLSearchParams(location.search).get('q');let ql=ql0?+ql0:phone?1:0,em=.016,run=0,still=0;
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||w===W0&&h===H0)return;W0=w;H0=h;const pr=Math.min(devicePixelRatio||1,LV[ql].pr);R.setPixelRatio(pr);R.setSize(w,h,false);const D2=R.getDrawingBufferSize(new T.Vector2);POST.size(D2.x,D2.y,LV[ql].s);cam.aspect=w/h;if(walk)cam.fov=cam.aspect<.8?82:66;cam.updateProjectionMatrix();need=true};
// ---- прогулка: глаза на высоте взрослого, стены не пускают
let walk=false,WP={x:XC,z:28.2,y:0,a:0,b:0},keys={},joy=null,inn=0;
const ground=(x,z,y)=>{let g=0;const top=h=>{if(h<=y+.55&&h>g)g=h};IN.userData.up.forEach(u=>{if(x>u[0]&&x<u[1]&&z>u[2]&&z<u[3])top(u[4])});if(x<=.35&&z>8&&z<10.3){if(x>-1.2)top(P);else if(x>-2.4)top(P-Math.ceil((-1.2-x)/.3)*.18)}const inb=x>.3&&x<45.1&&z>.3&&z<18.45||x>36.3&&x<45.1&&z<22.9&&z>18;if(inb){const st=x>15.4&&x<21&&z<4.7;if(st){if(z<1.7)top(P+1.65);else if(x>16.8&&x<19.6)top(P+1.65*(4.7-z)/3);else top(P+1.65+1.65*(z-1.7)/3)}else top(4.2);top(P)}else if(Math.abs(x-XC)<2.95&&z>=18.4){if(z<ZF+4.6)top(P);else if(z<ZF+6.3)top(Math.max(0,P-Math.ceil((z-ZF-4.6)/.34)*.15))}return g};
const hit=(x,z,y)=>{for(const c of COL)if(x>c[0]-.24&&x<c[1]+.24&&z>c[2]-.24&&z<c[3]+.24&&y+1.5>c[4]&&y+.42<c[5])return true;return x<-8.3||x>52.3||z<-5.5||z>32.9};
const WH=$('.wh'),JO=$('.joy');const setWalk=(on,r)=>{walk=on;if(cutN)setCut(0);root.classList.toggle('walk',on);need=true;keys={};joy=null;JO.style.display='none';cam.fov=on?(cam.aspect<.8?82:66):32;cam.near=on?.08:1;cam.updateProjectionMatrix();if(on){if(r){const v=r.view||[(r.x0+r.x1)/2,(r.z0+r.z1)/2,r.x1,r.z1];WP={x:v[0],z:v[1],y:r.y,a:Math.atan2(v[0]-v[2],v[1]-v[3]),b:-.06};let i=0;while(hit(WP.x,WP.z,WP.y)&&i++<60){const a=i*2.4,q=.12*Math.sqrt(i);WP.x=v[0]+Math.sin(a)*q;WP.z=v[1]+Math.cos(a)*q}}else WP={x:XC,z:24.9,y:0,a:0,b:.06}}else go('front',true);$('.rooms').hidden=true};
// названия комнат по-узбекски; язык общий с сайтом
const UZ={'Холл':'Xoll','Коридор 1 этажа':'1-qavat yoʻlagi','Коридор 2 этажа':'2-qavat yoʻlagi','Коридор у столовой':'Ovqat zali yoʻlagi','Коридор кухни':'Oshxona yoʻlagi','Столовая':'Ovqatlanish zali','Кухня':'Oshxona','Подсобная кухни':'Oshxona ombori','Медкабинет':'Tibbiyot xonasi','Логопед':'Logoped','Психолог':'Psixolog','Кабинет директора':'Direktor xonasi','Кабинет воспитателей':'Tarbiyachilar xonasi','Актовый зал':'Majlislar zali','Детский санузел':'Bolalar hojatxonasi','Лестница':'Zina','Вход':'Kirish','Игровая зона':'Oʻyin maydonchasi','Двор':'Hovli','1 этаж':'1-qavat','2 этаж':'2-qavat','Разрез':'Kesim'},tr=t=>window.L==='uz'?UZ[t]||t.replace(/^Группа (\d)$/,'$1-guruh'):t;let whN='';
const where=()=>{const r=IN.userData.rooms.filter(r=>WP.x>r.x0-.2&&WP.x<r.x1+.2&&WP.z>r.z0-.2&&WP.z<r.z1+.2&&Math.abs(WP.y-r.y)<1)[0];const t=r?r.n:WP.x>15.4&&WP.x<21&&WP.z<6.4&&WP.y>.5?'Лестница':WP.z>18&&WP.y>.5?'Вход':WP.x>45.4&&WP.z<25?'Игровая зона':'Двор';if(whN!==t){whN=t;WH.textContent=tr(t)}if(IN.userData.mirror)IN.userData.mirror.visible=!!r&&r.id.startsWith('zal');return!!r||WP.y>.8&&WP.x>0};
const step=dt=>{let f=0,s=0;if(joy){f=-joy.y;s=joy.x}if(keys.KeyW||keys.ArrowUp)f+=1;if(keys.KeyS||keys.ArrowDown)f-=1;if(keys.KeyD)s+=1;if(keys.KeyA)s-=1;if(keys.ArrowLeft)WP.a+=1.9*dt;if(keys.ArrowRight)WP.a-=1.9*dt;const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}const v=(keys.ShiftLeft?5.4:3)*dt,sn=Math.sin(WP.a),cs=Math.cos(WP.a),dx=(-sn*f+cs*s)*v,dz=(-cs*f-sn*s)*v;if(dx&&!hit(WP.x+dx,WP.z,WP.y))WP.x+=dx;if(dz&&!hit(WP.x,WP.z+dz,WP.y))WP.z+=dz;const g=ground(WP.x,WP.z,WP.y),d=g-WP.y;WP.y+=Math.abs(d)<.002?d:d*Math.min(1,dt*13);return!!(l||Math.abs(d)>.002||keys.ArrowLeft||keys.ArrowRight)};
addEventListener('keydown',e=>{if(!walk||e.target.closest&&e.target.closest('.rooms')&&/Arrow/.test(e.code)===false&&e.code!=='Escape')return;if(/^(Key[WASD]|Arrow|Shift)/.test(e.code)){keys[e.code]=1;e.preventDefault()}if(e.code==='Escape')$('.rooms').hidden?setWalk(false):$('.rooms').hidden=true});addEventListener('keyup',e=>{keys[e.code]=0});addEventListener('blur',()=>keys={});
// ---- разрез: этаж открывается сверху, как кукольный домик
let cutN=0;const cutP=new T.Plane(new T.Vector3(0,-1,0),99),cutZ=new T.Plane(new T.Vector3(0,0,1),-25.5),cutM=new Set;const setCut=n=>{cutN=n;if(n&&!cutM.size){const no=new Set(['trunk','lawn','water'].map(k=>M[k]));IN.traverse(o=>o.material&&cutM.add(o.material));for(const k in M)if(!no.has(M[k]))cutM.add(M[k]);S.children.forEach(o=>o.userData.cut&&cutM.add(o.material));cutM.forEach(q=>{q.clippingPlanes=[cutP,cutZ];q.clipIntersection=true;q.side=T.DoubleSide;q.needsUpdate=true});R.localClippingEnabled=true}cutP.constant=n===1?6.55:n===2?3.15:99;const b=$('[data-cut]');b.textContent=tr(n===1?'2 этаж':n===2?'1 этаж':'Разрез');b.setAttribute('aria-pressed',!!n);if(n){spin=false;t={y:c.y+Math.atan2(Math.sin(-.3-c.y),Math.cos(-.3-c.y)),p:.86,d:cam.aspect<.8?1.05:.82,x:22,h:3,z:13};root.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',false));if(calm)c={...t}}light();need=true};
const touched=()=>{root.classList.add('touched');spin=false};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);drag[e.pointerId]=[e.clientX,e.clientY];vy=0;touched();if(walk&&e.pointerType!=='mouse'&&!joy&&e.clientX<innerWidth*.45){joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:0,y:0};JO.style.display='block';JO.style.transform=`translate(${e.clientX-56}px,${e.clientY-56}px)`;JO.firstChild.style.transform=''}});
cv.addEventListener('pointermove',e=>{const o=drag[e.pointerId];if(!o)return;if(walk){if(joy&&joy.id===e.pointerId){let x=(e.clientX-joy.ox)/46,y=(e.clientY-joy.oy)/46;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=y;JO.firstChild.style.transform=`translate(${x*36}px,${y*36}px)`}else{WP.a+=(e.clientX-o[0])*.0042;WP.b=cl(WP.b+(e.clientY-o[1])*.0036,-1.1,1.1)}drag[e.pointerId]=[e.clientX,e.clientY];need=true;return}const dx=e.clientX-o[0],dy=e.clientY-o[1],ids=Object.keys(drag);
 if(ids.length>1){const b=drag[ids.find(i=>+i!==e.pointerId)],d0=Math.hypot(o[0]-b[0],o[1]-b[1]),d1=Math.hypot(e.clientX-b[0],e.clientY-b[1]);if(d0>8)t.d=cl(t.d*d0/d1,.28,1.35)}
 else{t.y-=dx*.0055;vy=-dx*.0055;t.p=cl(t.p+dy*.004,.05,1.35)}
 drag[e.pointerId]=[e.clientX,e.clientY];need=true;root.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',false))});

['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{delete drag[e.pointerId];if(joy&&joy.id===e.pointerId){joy=null;JO.style.display='none'}if(!calm&&!walk)t.y+=vy*9;need=true}));
cv.addEventListener('wheel',e=>{e.preventDefault();if(walk)return;t.d=cl(t.d*Math.exp(e.deltaY*.0012),.28,1.35);need=true;touched()},{passive:false});
cv.addEventListener('keydown',e=>{if(walk)return;const k={ArrowLeft:['y',-.25],ArrowRight:['y',.25],ArrowUp:['p',.12],ArrowDown:['p',-.12],'+':['d',-.12],'=':['d',-.12],'-':['d',.12]}[e.key];if(!k)return;e.preventDefault();t[k[0]]+=k[1];t.p=cl(t.p,.05,1.35);t.d=cl(t.d,.28,1.35);need=true;touched()});
root.addEventListener('click',e=>{const b=e.target.closest('[data-v],[data-z],[data-ev],[data-cut],[data-in],[data-out],[data-rooms],[data-r]');if(!b)return;touched();if('cut'in b.dataset)return setCut((cutN+1)%3);if('in'in b.dataset)return setWalk(true);if('out'in b.dataset)return setWalk(false);if('rooms'in b.dataset){$('.rooms').hidden=!$('.rooms').hidden;return}if(b.dataset.r)return setWalk(true,IN.userData.rooms.find(r=>r.id===b.dataset.r));if(b.dataset.v)go(b.dataset.v);else if(b.dataset.z){t.d=cl(t.d*(b.dataset.z==='+'?.8:1.25),.28,1.35);need=true}else{evT=evT?0:1;b.setAttribute('aria-pressed',!!evT);root.classList.toggle('eve',!!evT);need=true}});
new ResizeObserver(size).observe(stage);new IntersectionObserver(e=>{vis=e[0].isIntersecting;need=true}).observe(stage);

const FI=new T.DirectionalLight('#fff3e0',0);FI.position.set(.35,1,.6);S.add(FI);const names=()=>{$('.rooms .ls').innerHTML=[1,2].map(f=>`<h3>${tr(f+' этаж')}</h3><div>${IN.userData.rooms.filter(r=>r.f===f&&!r.hide).map(r=>`<button data-r="${r.id}">${tr(r.n)}</button>`).join('')}</div>`).join('');$('[data-cut]').textContent=tr(cutN===1?'2 этаж':cutN===2?'1 этаж':'Разрез');whN&&(WH.textContent=tr(whN))};names();addEventListener('lang',names);IN.userData.dirty=()=>need=true;
const light=()=>{const d=1-ev,n=Math.max(inn,cutN?.3:0),mix=(a,b)=>a+(b-a)*n;SKY.u.ev.value=ev;S.environment=n>.5?envIn:envOut;
 sun.intensity=.22+3.5*d;sun.color.set('#fff0da').lerp(new T.Color('#8fa8ff'),ev);sky.color.set('#cfe2fb').lerp(new T.Color('#6f86c9'),ev);sky.color.lerp(new T.Color('#fffaf2'),n);sky.groundColor.set('#b9b09a').lerp(new T.Color('#d8c4a8'),n);sky.intensity=mix(.3+.42*d,1.5);S.environmentIntensity=mix(.08+.5*d,.42);FI.intensity=.42*n;
 const gl=1-inn;M.glass.emissiveIntensity=ev*2.1*gl;M.big.emissiveIntensity=ev*1.8*gl;lamp.intensity=ev*60;lamp2.intensity=ev*70;lamp3.intensity=ev*80;M.glass.opacity=(.5+.42*ev)*gl+.08*inn;M.big.opacity=(.42+.4*ev)*gl+.08*inn;
 const f=POST.fx,g=POST.gr;f.md.value=inn>.5?16:110;f.ds.value=inn>.5?.022:.0011;f.ar.value=inn>.5?.5:walk?.6:1.5;g.sc.value.copy(sun.color).multiplyScalar(sun.intensity*.62);g.bk.value=mix(.09+.13*ev,.075);g.aoK.value=walk&&inn<.5?.7:.9;g.ex.value=mix(.92+.1*ev,.9);g.con.value=mix(1.1,1.12);g.sat.value=1.05-.03*ev;g.vg.value=.24;g.gain.value.set(1.0-.03*ev*gl,1,1.0+.07*ev*gl);g.lift.value.set(.0,.02*ev,.06*ev)};
const paint=full=>{const L=LV[ql],k=full&&!L.rf?.5:L.rf,db=R.getDrawingBufferSize(new T.Vector2);let y=-99;if(k){if(walk&&inn>.5)y=WP.y>4.45&&WP.y<4.7?4.56:WP.y<2.6?P:4.2;else if(Math.hypot(cam.position.x-12.6,cam.position.y,cam.position.z-28.6)<75)y=.52}
 RF.u.uRK.value=0;if(y>-9&&cam.position.y>y+.1){RF.render(cam,y===.52?y:y+.005,Math.round(db.x*k),Math.round(db.y*k));RF.u.uRK.value=1}POST.render({vol:L.vol||full,ao:L.ao||full,th:inn>.5?1.25:1.05})};
const K=['y','p','d','x','h','z'];
const loop=now=>{requestAnimationFrame(loop);const raw=(now-last)/1000,dt=Math.min(.05,raw);last=now;if(document.hidden)return;
 if(spin&&root.classList.contains('ready')){t.y+=dt*.07;need=true}
 const k=1-Math.exp(-dt*5);let mv=false;K.forEach(i=>{const e=t[i]-c[i];if(Math.abs(e)>.0004){c[i]+=e*k;mv=true}});if(Math.abs(evT-ev)>.002){ev+=(evT-ev)*(calm?1:1-Math.exp(-dt*3));light();mv=true}
 if(walk&&step(dt))mv=true;const wi=walk&&where()?1:0;if(Math.abs(wi-inn)>.01){inn+=(wi-inn)*(1-Math.exp(-dt*5));if(Math.abs(wi-inn)<=.01)inn=wi;light();mv=true}
 if(!mv&&!need){run=0;if(still&&ql>1&&now-still>220){still=0;paint(true)}return}need=false;still=now;if(++run>8&&raw<.5){em=em*.92+raw*.08;if(run>34&&em>.034&&ql<3&&!ql0){ql++;run=0;em=.016;W0=0;size()}}if(walk){const st=WP.x>13&&WP.x<23.5&&WP.z<13||WP.x>14&&WP.x<23&&WP.z>18.3;I1.visible=WP.y<3||st;I2.visible=WP.y>2.4||st||WP.z>23&&WP.y<.5||WP.x>45.4;cam.position.set(WP.x,WP.y+1.45,WP.z);cam.rotation.set(WP.b,WP.a,0,'YXZ');cam.updateMatrixWorld();paint();return}I1.visible=I2.visible=true;IN.userData.mirror.visible=false;cam.rotation.order='XYZ';const D=c.d*base(),q=Math.cos(c.p);cam.position.set(c.x+D*q*Math.sin(c.y),c.h+D*Math.sin(c.p),c.z+D*q*Math.cos(c.y));cam.position.y=Math.max(1.2,cam.position.y);cam.lookAt(c.x,c.h,c.z);cam.updateMatrixWorld();paint()};
light();size();R.shadowMap.needsUpdate=true;go('front');if(calm)c={...t};{const t0=performance.now(),go2=()=>{if(!texOK&&performance.now()-t0<9000)return setTimeout(go2,60);requestAnimationFrame(n=>{last=n;vis=true;need=true;loop(n);root.classList.add('ready');window.DOM3D.ok=1})};go2()}
window.DOM3D={cam,cut:setCut,q:()=>ql,T:[S,M,POST,RF,sun,sky],go:n=>{spin=false;go(n,true)},eve:v=>{evT=ev=v;light();root.classList.toggle('eve',!!v);need=true},walk:(id,o)=>{setWalk(!!id,IN.userData.rooms.find(r=>r.id===id));if(o)Object.assign(WP,o);inn=where()?1:0;light();need=true},W:()=>WP,hit,ground,rooms:()=>IN.userData.rooms,step:(k,n)=>{keys={};k.forEach(i=>keys[i]=1);for(let i=0;i<n;i++)step(.03);keys={};need=true;return[WP.x,WP.y,WP.z].map(v=>+v.toFixed(2)).join()+' '+(where(),WH.textContent)},set:o=>{spin=false;Object.assign(t,o);c={...t};need=true},info:()=>R.info.render};
}

start();
