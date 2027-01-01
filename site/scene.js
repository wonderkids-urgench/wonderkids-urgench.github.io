// Главная страница: десять кубиков живут на одной сцене и при прокрутке складываются в новый раздел
import * as T from './three.min.js';
import {RoundedBoxGeometry} from './RoundedBoxGeometry.js';
import {RoomEnvironment} from './RoomEnvironment.js';
import {vondi} from './vondi.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,uz=()=>window.L==='uz'?1:0;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,smooth=t=>t*t*(3-2*t);
const ZONES=[['Практическая жизнь','Переливать, застёгивать, накрывать на стол. Бытовые дела дают уверенность.','#F2BC45'],['Сенсорика','Розовая башня, цилиндры, цветные таблички. Ребёнок различает размер, цвет и форму.','#E39AA6'],['Язык','Шершавые буквы и подвижный алфавит ведут от звука к письму и чтению.','#C2566E'],['Математика','Числовые штанги и золотые бусины. Количество можно потрогать руками.','#E98538'],['Культура','Глобус, карты-пазлы, растения и животные. Ребёнок знакомится с миром.','#9CC5AE']];
const DAY=[[510,'Приход, свободная игра'],[540,'Завтрак'],[570,'Рабочий цикл Монтессори'],[660,'Второй завтрак и прогулка'],[750,'Обед'],[780,'Дневной сон'],[930,'Полдник и кружки'],[990,'Ужин и игры во дворе'],[1050,'Домой']];
const ZU=[['Amaliy hayot','Quyish, tugma qadash, dasturxon tuzash. Kundalik ishlar bolaga ishonch beradi.'], ['Sensorika','Pushti minora, silindrlar, rangli lavhalar. Bola oʻlcham, rang va shaklni ajratadi.'], ['Til','Gʻadir-budur harflar va harakatlanuvchi alifbo tovushdan yozuv va oʻqishga olib boradi.'], ['Matematika','Raqamli tayoqchalar va oltin munchoqlar. Miqdorni qoʻl bilan ushlash mumkin.'], ['Madaniyat','Globus, xarita-boshqotirmalar, oʻsimlik va hayvonlar. Bola dunyo bilan tanishadi.']];
const DU=['Kelish, erkin oʻyin', 'Nonushta', 'Montessori ish sikli', 'Ikkinchi nonushta va sayr', 'Tushlik', 'Kunduzgi uyqu', 'Poldnik va toʻgaraklar', 'Kechki ovqat va hovlida oʻyin', 'Uyga'];
$('zones').innerHTML=ZONES.map(z=>`<article><h2>${z[0]}</h2><p>${z[1]}</p></article>`).join('')+`<div class="zd">${'<i></i>'.repeat(5)}</div>`;
const ZA=[...$('zones').querySelectorAll('article')],ZD=[...$('zones').querySelectorAll('.zd i')];

const words2=()=>{ZA.forEach((a,j)=>{const w=uz()?ZU[j]:ZONES[j];a.children[0].textContent=w[0];a.children[1].textContent=w[1]});$('ev').textContent=(uz()?DU[Math.max(0,evn)]:DAY[Math.max(0,evn)][1])};addEventListener('lang',()=>{words2();setTimeout(measure,60)});
// ---- прокрутка: s это номер раздела с дробью перехода, k это путь внутри раздела
const SC=[...document.querySelectorAll('.sc')];let M=[],vh=1,vw=1,MT=0,MB=0;
const measure=()=>{vh=innerHeight;vw=document.documentElement.clientWidth;M=SC.map(e=>{const t=e.getBoundingClientRect().top+scrollY;return[t,t+e.offsetHeight-vh]});const m=$('more').getBoundingClientRect();MT=m.top+scrollY;MB=MT+m.height};
const where=y=>{let i=0;while(i<M.length-1&&y>=M[i+1][0])i++;const[a,b]=M[i],k=b>a?cl((y-a)/(b-a)):0,tr=i<5?cl((y-b)/(M[i+1][0]-b)):0;return i===5&&y>=MT?{i:6,k:0,tr:0}:{i,k,tr}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;e.preventDefault();const i=+b.dataset.go,[a,z]=M[i];scrollTo({top:i===2?z:i===1?mix(a,z,.45):i===5?z:a,behavior:calm?'auto':'smooth'})});

// ---- сцена
const cv=$('gl');let R=null;try{R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch{cv.remove()}
const S=new T.Scene,cam=new T.PerspectiveCamera(35,1,.1,80);cam.position.z=14;const H=2*14*Math.tan(17.5*Math.PI/180);let Wd=1,mob=false;
const TX=[];const sun=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshStandardMaterial({color:'#FFC443',emissive:'#F09A20',emissiveIntensity:.55,roughness:.5}));
const LET=[...'WONDERKIDS'],LC=['#284E43','#D2661B','#8A2E44','#B27A08'],WOOD='#EBCB98',PINK='#E58FA0';
const C=LET.map((_,i)=>({g:new T.Group,vx:0,vy:0,ax:0,ay:0,spin:0,st:0,fall:-(i%6)*.09-(i>5?.35:0)}));
function wood(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);let q=7;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<70;i++){const y=r()*256,a=.03+r()*.07,b=r()*9;x.strokeStyle=`rgba(120,72,20,${a})`;x.lineWidth=.6+r()*2.4;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(80,y+b,170,y-b,256,y+b*.4);x.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function letter(s,col){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=col;x.font='800 196px "Baloo 2",Jost,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';const m=x.measureText(s);x.fillText(s,128,128+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
if(R){R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment,.04).texture;S.environmentIntensity=.55;
const L=new T.DirectionalLight('#fff3dc',2.3);L.position.set(-5,8,10);L.castShadow=true;L.shadow.mapSize.set(1024,1024);Object.assign(L.shadow.camera,{left:-10,right:10,top:8,bottom:-8,far:40});L.shadow.radius=7;L.shadow.bias=-.0006;S.add(L);
const wall=new T.Mesh(new T.PlaneGeometry(60,40),new T.ShadowMaterial({opacity:.17}));wall.position.z=-1.7;S.wall=wall;wall.receiveShadow=true;S.add(wall);sun.visible=false;S.add(sun);
const geo=new RoundedBoxGeometry(1,1,1,4,.085),map=wood(),no=new T.MeshBasicMaterial({visible:false});
C.forEach((o,i)=>{const m=o.m=new T.MeshStandardMaterial({color:WOOD,map,roughness:.62}),b=new T.Mesh(geo,m);b.castShadow=b.receiveShadow=true;const l=o.l=new T.MeshStandardMaterial({transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}),f=new T.Mesh(geo,[no,no,no,no,l,l]);f.scale.setScalar(1.002);o.g.add(b,f);S.add(o.g);o.b=b});
document.fonts.load('800 40px "Baloo 2"','WONDERKIS').catch(()=>0).then(()=>{C.forEach((o,i)=>{o.l.map=letter(LET[i],LC[i%4]);o.l.needsUpdate=true})})}

// расстановки: каждая возвращает место кубика i. x,y,z, поворот, размер, цвет, видна ли буква
const rect=e=>{const r=e.getBoundingClientRect(),u=H/vh;return{x:(r.left+r.width/2-vw/2)*u,y:-(r.top+r.height/2-vh/2)*u,w:r.width*u,h:r.height*u}};
let slot=null;const tw=(k,i)=>(k*1.12+.13-i*.09)/.22;   // когда падает кубик i розовой башни
const cubeSize=(cy,wide)=>Math.min(wide/6.75,mob?9:Math.min(H*.27,(H/2-92*H/vh-cy)/1.12));
const words=(i,cy,wide)=>{const top=i<6,n=top?6:4,j=top?i:i-6,u=cubeSize(cy,wide),gap=u*1.13;return{x:(j-(n-1)/2)*gap,y:cy+(top?.57:-.57)*u*1.02,z:0,rx:.1,ry:[-.22,.14,-.08,.2,-.16,.1,.2,-.12,.16,-.2][i],rz:[.03,-.05,.02,.05,-.03,.04,-.05,.03,-.02,.05][i],s:u,c:WOOD,l:1}};
const EDGE=[[-.44,.3],[-.3,.4],[.08,.42],[.33,.38],[.45,.2],[.46,-.14],[.36,-.38],[-.2,-.42],[-.46,-.08],[-.4,-.34]];
const LAY=[
i=>words(i,H*(mob?.17:.13),Wd*(mob?.93:.74)),
(i,k)=>{const f=1+smooth(cl((k-.35)/.5))*.9,[x,y]=EDGE[i];return{x:x*Wd*f,y:y*H*f,z:1.5,rx:.5+i,ry:i*1.3+k*3,rz:i*.7+k,s:mob?.55:.85,c:WOOD,l:1}},
(i,k)=>{const u=H*(mob?.42:.72)/55,sz=(10-i)*u;let y=-55*u/2;for(let j=0;j<i;j++)y+=(10-j)*u;const t=io(cl(tw(k,i))),a=k*2.2+.5;return{x:(mob?0:Wd*.23)+(1-t)*Math.cos(i*2.1)*Wd*.2,y:(mob?H*.17:-.25)+y+sz/2+(1-t)*(H*.75),z:0,rx:.16*(1)+(1-t)*3,ry:a+(1-t)*5,rz:(1-t)*2,s:sz*.985,c:PINK,l:0,tower:1}},
(i,k)=>{const p=i>>1,small=i&1,q=k*4.6-.3,base=Math.floor(q),r=cl(base+smooth(cl((q-base-.25)/.5)),0,4),a=(p-r)*Math.PI*2/5,f=(Math.cos(a)+1)/2,R0=mob?Wd*.36:Math.min(Wd*.2,3.1),s=(small?.62:1.28)*(mob?.72:1)*mix(.75,1.35,f*f);return{x:(mob?0:Wd*.23)+Math.sin(a)*R0,y:(mob?H*.19:.1)+(small?.98:0)*(mob?.72:1)*mix(.75,1.35,f*f)-f*.35,z:Math.cos(a)*R0*.8-R0*.6,rx:.18,ry:a+.5+(small?.6:0),rz:0,s,c:small?WOOD:ZONES[p][2],l:0}},
(i,k,t)=>{const n=dayAt(k),a=i===n.n&&i<9,w=Wd*(mob?.86:.78),s=Math.min(w/9*.72,.95);return{x:(Math.min(i,8)-4)*w/9,y:-H*(mob?.27:.33)+(a?s*.55:0),z:0,rx:a?.35:.12,ry:a?.6+t*.7:(i%3-1)*.2,rz:0,s:i===9?.001:s,c:i<n.n?'#5D8A76':a?'#E98538':WOOD,l:0}},
(i,k)=>{const j=i%5,row=i/5|0,q=slot||{x:0,y:0,w:4,h:1.6},s=Math.min(q.w/5.8,q.h/2.35),paid=i<Math.floor(k*9.5);return{x:q.x-q.w/2+s*(.6+j*1.14),y:q.y+(row?-.57:.57)*s,z:0,rx:.12+(paid?Math.PI*2:0),ry:.22,rz:0,s,c:paid?'#3F7563':WOOD,l:0}},
i=>words(i,H*(mob?.2:.17),Wd*(mob?.9:.6))];
const dayAt=k=>{const q=cl(k*1.04-.02)*8,n=Math.round(q),b=Math.min(7,Math.floor(q)),f=q-b;return{n,m:Math.round(mix(DAY[b][0],DAY[b+1][0],cl(f))/5)*5,q}};
const BG=[()=>'#F8F1E4',()=>'#F3E4CC',()=>'#F3CDD3',()=>'#284E43',k=>ramp(k,['#FBE3B8','#FDF0CF','#CFE3DC','#F9D58F','#EDA873']),()=>'#F1E5CF',()=>'#284E43'];
const A=new T.Color,B=new T.Color,Q=new T.Color;function ramp(k,a){const q=cl(k,0,.999)*(a.length-1),i=q|0;return'#'+Q.set(a[i]).lerp(B.set(a[i+1]),q-i).getHexString()}

let ys=scrollY,last=performance.now(),px=0,py=0,has=false,clk='',evn=-1,zn=-1;const T0=last;
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;has=true;px=(e.clientX/vw-.5)*Wd;py=-(e.clientY/vh-.5)*H});
addEventListener('click',e=>{if(!R||window.PAUSE||e.target.closest('a,button,input'))return;const r=new T.Raycaster;r.setFromCamera(new T.Vector2(e.clientX/vw*2-1,1-e.clientY/vh*2),cam);const h=r.intersectObjects(C.map(o=>o.b))[0];if(h)C.find(o=>o.b===h.object).st+=Math.PI*2});
function size(){measure();mob=vw<=760;if(R){R.setPixelRatio(Math.min(devicePixelRatio,mob?1.75:2));R.setSize(vw,vh,false);cam.aspect=vw/vh;cam.updateProjectionMatrix()}Wd=H*vw/vh;if(S.wall)S.wall.position.z=mob?-.9:-1.7}
size();addEventListener('resize',size);document.fonts.ready.then(measure);new ResizeObserver(measure).observe($('more'));words2();
const inner=SC.map(s=>s.querySelector('.pin'));
function frame(now){requestAnimationFrame(frame);if(window.PAUSE){last=now;return}const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-T0)/1000;
ys=calm||Math.abs(scrollY-ys)<.3?scrollY:ys+(scrollY-ys)*(1-Math.exp(-dt*7.5));if(ys>=MT&&scrollY>=MT&&ys+vh<=MB&&scrollY+vh<=MB)return;const{i,k,tr}=where(ys),real=where(scrollY);
// фон и тексты
const f=smooth(cl((tr-.25)/.5));A.set(BG[i](k));if(tr)A.lerp(Q.set(BG[i+1](0)),f);$('bg').style.background='#'+A.getHexString();
inner.forEach((e,j)=>{const o=j===real.i?1-cl(real.tr*2.4):j===real.i+1?cl(real.tr*2.4-1.4):0;e.style.opacity=o;e.style.visibility=o>0?'visible':'hidden'});
// фото класса: раскрывается на весь экран, потом камера входит в розовую башню. На телефоне оно раскрывается ещё по дороге и проходится за один свайп
const ph=$('photo'),op=i===0?tr:i===1?1:i===2?1:0;if(i<3&&op>0&&!(i===2)){ph.style.visibility='visible';const o=mob?(i===0?smooth(cl((tr-.4)/.6)):1):i===0?0:io(cl(k/.34)),e=i===0?smooth(tr):1,z=i===1?mob?smooth(k)*.25+tr*.7:smooth(cl((k-.55)/.45)):0;const top=mix(mix(100,30,e),0,o),sd=mix(mob?12:30,0,o),bt=mix(i===0?mix(-60,18,e):18,0,o);ph.style.clipPath=`inset(${top}% ${sd}% ${bt}% ${sd}% round ${mix(34,0,o)}px)`;ph.style.opacity=1-smooth(cl((i===1?tr:0)*2.2));ph.firstChild.style.transformOrigin='47.2% 47%';ph.firstChild.style.objectPosition=mob?'46% 50%':'50% 50%';ph.firstChild.style.transform=`scale(${mix(1.12,1,o)*(1+z*(mob?2.2:4.2)+(i===1?tr:0)*1.5)})`}else ph.style.visibility='hidden';
$('cap').style.opacity=mob?1:cl((k-.28)/.1)*(1-cl((k-.55)/.12));
if(i===2||i===1){const n=i===1?0:C.filter((_,j)=>tw(k,j)>.92).length;if($('cn').textContent!==String(n))$('cn').textContent=n}
const z=i<3?0:i>3?4:cl(Math.floor(k*4.6-.3+.5),0,4);if(z!==zn){zn=z;ZA.forEach((a,j)=>{a.classList.toggle('o',j===z);a.setAttribute('aria-hidden',j!==z)});ZD.forEach((a,j)=>a.classList.toggle('o',j===z))}
const d=dayAt(i<4?0:i>4?1:k),c=`${String(d.m/60|0).padStart(2,'0')}:${String(d.m%60).padStart(2,'0')}`;if(c!==clk)$('clock').textContent=clk=c;if(d.n!==evn){evn=d.n;$('ev').textContent=uz()?DU[d.n]:DAY[d.n][1];if(!calm)$('ev').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'})}
if(i===4&&tr>0||i===5||i===6){const u=i===4?0:i===5?1:1,q=i===4?tr:1;$('win').style.transform=calm?'':`perspective(1400px) rotateX(${mix(38,i===5?mix(10,0,cl(k*2.5)):0,smooth(q))}deg) translateY(${mix(120,0,smooth(q))}px)`;slot=rect($('slot'))}
stage(i,k,tr,t,dt);
if(!R)return;
// солнце
const si=i===4?1-smooth(cl(tr*2)):i===3?smooth(cl(tr*2-1)):0;sun.visible=si>.01;if(si){const a=Math.PI*(1-cl(i===4?k:0));sun.position.set(Math.cos(a)*Wd*.42,-H*.12+Math.sin(a)*H*(mob?.18:.3),-1);sun.scale.setScalar(si*(mob?.42:.62))}
S.wall.material.opacity=i===1?.07:.17;
// кубики
C.forEach((o,j)=>{const a=LAY[i](j,k,t);let v=a;if(tr>0&&i<6){const b=LAY[i+1](j,0,t),q=io(cl((tr*1.35-j*.035)));const arc=Math.sin(q*Math.PI);v={};for(const n of['x','y','z','rx','ry','rz','s','l'])v[n]=mix(a[n],b[n],q);v.z+=arc*2.2;v.rx+=arc*.7;v.ry+=q*Math.PI*2*(j%2?1:-1)%(Math.PI*2);v.c='#'+A.set(a.c).lerp(B.set(b.c),q).getHexString()}
// первое появление: кубики падают сверху и пружинят
if(!calm&&t<3.2&&i===0&&!tr){const q=t+o.fall-.25,h=q<0?1:q<.55?1-(q/.55)**2:Math.abs(Math.exp(-(q-.55)*5)*Math.sin((q-.55)*9))*.16;v={...v,y:v.y+h*H*1.05,rz:v.rz+h*1.4*(j%2?1:-1),rx:v.rx+h*1.1}}
if(!calm&&!v.tower)v.y+=Math.sin(t*1.1+j)*.035*v.s;
let tx=0,ty=0;if(has&&!calm){const dx=v.x-px,dy=v.y-py,n=Math.hypot(dx,dy),r=v.s*1.9;if(n<r){const w=(1-n/r)*.75;ty=-dx/r*w*2;tx=dy/r*w*2}}
o.vx+=((tx-o.ax)*70-o.vx*9)*dt;o.vy+=((ty-o.ay)*70-o.vy*9)*dt;o.ax+=o.vx*dt;o.ay+=o.vy*dt;o.spin+=(o.st-o.spin)*(1-Math.exp(-dt*5));
o.g.position.set(v.x,v.y,v.z);o.g.rotation.set(v.rx+o.ax,v.ry+o.ay+o.spin,v.rz);o.g.scale.setScalar(Math.max(.001,v.s));o.g.visible=v.s>.01;
if(tr>0)o.m.color.set(v.c);else o.m.color.lerp(Q.set(v.c),calm?1:1-Math.exp(-dt*9));o.l.opacity=v.l;o.l.visible=v.l>.01});
if(!calm){cam.position.x+=((has?px*.035:0)-cam.position.x)*dt*3;cam.position.y+=((has?py*.03:0)-cam.position.y)*dt*3;cam.lookAt(cam.position.x*.6,cam.position.y*.6,0)}
R.render(S,cam)}

// ---- Вонди идёт через все разделы. Место задаёт прокрутка: точка под ногами в пикселях и рост
const V=vondi($('vo'),{on:true}),low=document.querySelector('.s0 .low'),cap=$('cap'),win=$('win');let jump=9,vx=0,dir=1,lz=-1,full=false;
$('vo').addEventListener('click',()=>{jump=0});
const hop=q=>{const f=q-Math.floor(q);return f<.3||f>.7?0:Math.sin((f-.3)/.4*Math.PI)};
const beside=(cy,wide)=>{const u=cubeSize(cy,wide);return{x:2.9*u*1.13,y:cy-.58*u-u*.5,h:u*1.34}};
const SPOT=[
()=>{if(mob){const r=low.getBoundingClientRect();return{x:vw*.8,y:r.top+(scrollY-ys)*0+8,h:vh*.17,wave:1}}const b=beside(H*.13,Wd*.74);return{...U(b),wave:1}},
k=>{const r=cap.getBoundingClientRect(),h=vh*(mob?.17:.25);if(mob)return{x:r.left+r.width*.78,y:r.top-inner[1].getBoundingClientRect().top+4,h,wave:1};const o=smooth(cl((k-.24)/.1))*(1-smooth(cl((k-.56)/.1)));return{x:r.left+r.width*(mob?.78:.86),y:mix(vh+h*1.15,r.top+4,o),h,wave:o}},
k=>{const u=H*(mob?.42:.72)/55,h=vh*(mob?.2:.32),b=U({x:(mob?0:Wd*.23)+5*u,y:(mob?H*.17:-.25)-27.5*u,h:1}),done=k>.985;return{x:b.x+h*(mob?.42:.6),y:b.y+4,h,cheer:done?1:0,up:done?0:1,look:-1,lift:done?Math.abs(Math.sin(performance.now()/170))*.14:0}},
k=>{const h=vh*(mob?.15:.27),q=k*4.6-.3;if(mob){const r=$('zones').getBoundingClientRect();return{x:vw*.82,y:r.top+18,h,up:1,look:-1,lift:hop(q)*.3}}return{...U({x:Wd*.23,y:-H*.45,h:1}),h,up:1,lift:hop(q)*.18,cheer:hop(q)>.05?1:0}},
k=>{const w=Wd*(mob?.86:.78),s=Math.min(w/9*.72,.95),q=dayAt(k).q,b=Math.min(7,Math.floor(q)),x=b+smooth(cl((q-b-.3)/.4)),h=vh*(mob?.13:.17);return{...U({x:(x-4)*w/9,y:-H*(mob?.27:.33)+s*(.55+.62),h:1}),h,lift:hop(Math.min(q,7.999))*.16,look:.8}},
k=>{const r=win.getBoundingClientRect(),h=mob?vh*.1:Math.min(vh*.17,r.top-70);return{x:r.left+r.width*.82,y:r.top-(mob?3:5),h,wave:k>.75?1:0,look:-.7}},
()=>{const b=beside(H*(mob?.2:.17),Wd*(mob?.9:.6)),p=U(b);return mob?{...p,x:vw*.86,h:vh*.13,y:p.y+vh*.05,wave:1}:{...p,wave:1}}];
function U(o){const q=vh/H;return{x:vw/2+o.x*q,y:vh/2-o.y*q,h:o.h*q}}
function stage(i,k,tr,t,dt){const a=SPOT[i](k);let v=a,arc=0;
if(tr>0&&i<6){const b=SPOT[i+1](0),q=smooth(cl((tr-.15)/.7));arc=Math.sin(q*Math.PI);v={};for(const n of['x','y','h'])v[n]=mix(a[n],b[n],q);for(const n of['wave','cheer','up','look','lift'])v[n]=q<.5?a[n]:b[n];v.y-=arc*vh*.1}
jump+=dt/.62;const jj=jump<1?Math.sin(jump*Math.PI):0,li=(v.lift||0)+jj*.4;
const enter=calm?1:smooth(cl((t-1.2)/.8));v.x=mix(vw+v.h,v.x,enter);
const sp=dt?(v.x-(stage.x??v.x))/dt/v.h:0;stage.x=v.x;vx=mix(vx,sp,1-Math.exp(-dt*10));if(vx>.15)dir=1;else if(vx<-.15)dir=-1;
const mv=Math.min(1,Math.abs(vx)*1.6);V.walk=calm?0:mv;V.air=calm?0:Math.min(1,li*3+arc*.8);V.cheer=Math.max(v.cheer||0,jj>.1?1:0);V.wave=mv>.2?0:v.wave||0;V.up=v.up||0;V.look=mv>.12?dir:v.look||0;
const s=v.h/140,y=v.y-li*v.h;V.el.style.transform=`translate(${(v.x-50*s).toFixed(1)}px,${(y-138.4*s).toFixed(1)}px) scale(${s.toFixed(4)})`;V.el.style.visibility='visible'}
// Вонди на странице входа и пробежка при смене страницы
const VJ=vondi($('vj'));VJ.tick=v=>{const q=window.JV||{},h=(performance.now()-(window.HOPJ||-9e9))/600,a=h<1&&!calm?Math.sin(h*Math.PI):0;v.wave=q.wave?1:0;v.cheer=q.cheer||a>.1?1:0;v.look=mob?0:q.up?1:0;v.air=a;v.el.style.transform=`translateY(${-a*22-(q.cheer&&!calm?Math.abs(Math.sin(performance.now()/180))*10:0)}%)`};
const VR=vondi($('vr'),{on:false,walk:1.3,look:1});
window.RUN=ms=>{if(calm)return;const h=Math.min(vh*.42,vw*.7),s=h/281;VR.on=true;VR.el.style.visibility='visible';VR.el.animate([{transform:`translate(${-h}px,${vh-h*1.02}px) scale(${s})`},{transform:`translate(${vw+h*.3}px,${vh-h*1.02}px) scale(${s})`}],{duration:ms,easing:'linear'}).finished.then(()=>{VR.on=false;VR.el.style.visibility='hidden'})};
requestAnimationFrame(frame);
