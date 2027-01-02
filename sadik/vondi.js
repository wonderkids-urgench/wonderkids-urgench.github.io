// Вонди для 3D-садика: настоящие объёмные детали на шарнирах. Единицы модели как в bot/src/vondi.py (рост головы 3,84), масштаб задаёт VK.
import * as T from './three.min.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),mat=(c,r=.65,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o});
const W=mat('#f4efe4',.72),G=mat('#1a6a42',.6),B=mat('#8c1c3c',.6),Y=mat('#f2b21d',.4),K=mat('#2a2420',.35),N=mat('#f0542c',.4),C=mat('#f0bfaa',.85),WT=mat('#ffffff',.2);
// труба по точкам [x,y,z,r] с круглыми концами; u вдоль длины хранится для изгиба
const tube=(P,m,{flat=1,seg=40,rad=20}={})=>{const cv=new T.CatmullRomCurve3(P.map(p=>V(p[0],p[1],p[2])),false,'centripetal'),rc=new T.CatmullRomCurve3(P.map((p,i)=>V(i,p[3],0)),false,'catmullrom');const fr=cv.computeFrenetFrames(seg,false),pos=[],uu=[],idx=[],rings=[];
 const ra=u=>{const f=u*(P.length-1),i=Math.min(P.length-2,Math.floor(f)),k=f-i,s=k*k*(3-2*k);return P[i][3]+(P[i+1][3]-P[i][3])*s};
 for(let j=6;j>0;j--){const a=j/6*Math.PI/2;rings.push([0,Math.cos(a),-Math.sin(a)])}for(let i=0;i<=seg;i++)rings.push([i/seg,1,0]);for(let j=1;j<=6;j++){const a=j/6*Math.PI/2;rings.push([1,Math.cos(a),Math.sin(a)])}
 rings.forEach(([u,k,o])=>{const i=Math.round(u*seg),c=cv.getPoint(u),r=ra(u),t=fr.tangents[i],n=V(0,0,1).sub(t.clone().multiplyScalar(t.z)).normalize(),b=t.clone().cross(n);c.addScaledVector(t,o*r);for(let q=0;q<=rad;q++){const a=q/rad*Math.PI*2,x=Math.cos(a)*r*k*flat,y=Math.sin(a)*r*k;pos.push(c.x+n.x*x+b.x*y,c.y+n.y*x+b.y*y,c.z+n.z*x+b.z*y);uu.push(u)}});
 const w=rad+1;for(let i=0;i<rings.length-1;i++)for(let q=0;q<rad;q++){const a=i*w+q;idx.push(a,a+1,a+w,a+1,a+w+1,a+w)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
 // шов: сравнять нормали первой и последней точки кольца
 const nn=g.attributes.normal;for(let i=0;i<rings.length;i++){const a=i*w,b=a+rad,v=V(nn.getX(a)+nn.getX(b),nn.getY(a)+nn.getY(b),nn.getZ(a)+nn.getZ(b)).normalize();nn.setXYZ(a,v.x,v.y,v.z);nn.setXYZ(b,v.x,v.y,v.z)}
 g.userData={p0:new Float32Array(pos),u:uu,n0:nn.array.slice()};const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;return o};
const ball=(x,y,z,r,m,s=[1,1,1])=>{const o=new T.Mesh(new T.SphereGeometry(r,48,32),m);o.position.set(x,y,z);o.scale.set(...s);o.castShadow=o.receiveShadow=true;return o};
const bendU=(o,ax,az,base)=>{// изгиб: чем дальше от корня, тем сильнее поворот
 const g=o.geometry,{p0,u,n0}=g.userData,P=g.attributes.position,Q=g.attributes.normal,q=new T.Quaternion,e=new T.Euler,v=V(0,0,0);for(let i=0;i<u.length;i++){const k=Math.pow(u[i],1.15);e.set(ax*k,0,az*k);q.setFromEuler(e);v.set(p0[i*3]-base[0],p0[i*3+1]-base[1],p0[i*3+2]-base[2]).applyQuaternion(q);P.setXYZ(i,v.x+base[0],v.y+base[1],v.z+base[2]);v.set(n0[i*3],n0[i*3+1],n0[i*3+2]).applyQuaternion(q);Q.setXYZ(i,v.x,v.y,v.z)}P.needsUpdate=Q.needsUpdate=true};
export const VK=.27;
export function makeVondi(){
 const root=new T.Group,hip=new T.Group,body=new T.Group,head=new T.Group;root.add(hip);hip.add(body);hip.scale.setScalar(VK);
 // тело: груша
 const pr=[[0,.42],[.22,.43],[.42,.52],[.55,.70],[.585,.92],[.55,1.18],[.47,1.45],[.38,1.72],[.33,1.95],[0,2.05]].map(p=>new T.Vector2(...p)),sp=new T.SplineCurve(pr).getPoints(60).map(p=>new T.Vector2(Math.max(0,p.x),p.y));const bd=new T.Mesh(new T.LatheGeometry(sp,56),W);bd.castShadow=bd.receiveShadow=true;body.add(bd);
 // хвостик
 const tail=new T.Group;tail.position.set(0,.84,-.62);tail.add(ball(0,0,-.10,.27,W,[1,.95,.9]));body.add(tail);
 const arms={},legs={};
 for(const q of[-1,1]){const a=new T.Group;a.position.set(q*.34,1.64,0);a.add(tube([[0,0,0,.165],[0,-.38,.03,.18],[0,-.80,.10,.2]],W));body.add(a);arms[q]=a;
  const l=new T.Group;l.position.set(q*.27,.66,0);l.add(tube([[0,0,0,.2],[0,-.25,0,.19],[0,-.47,0,.18]],W));const f=new T.Group;f.position.set(0,-.47,0);f.add(tube([[0,0,-.05,.18],[q*.05,-.01,.17,.172],[q*.07,-.015,.33,.165]],W));l.add(f);l.userData.f=f;hip.add(l);legs[q]=l}
 // платок
 const tr=new T.Mesh(new T.TorusGeometry(.40,.135,24,72),B);tr.rotation.x=Math.PI/2;tr.scale.set(1.08,1.05,.95);tr.position.y=1.9;tr.castShadow=tr.receiveShadow=true;body.add(tr);
 const tails=[tube([[-.05,1.84,.50,.07],[-.34,1.70,.60,.15],[-.62,1.60,.60,.10],[-.80,1.57,.56,.02]],B,{flat:.4}),tube([[-.03,1.82,.50,.07],[-.17,1.56,.64,.14],[-.32,1.30,.70,.10],[-.42,1.16,.70,.02]],B,{flat:.4})];body.add(...tails);
 const bt=new T.Mesh(new T.CylinderGeometry(.15,.155,.09,40),Y);bt.rotation.x=Math.PI/2;bt.position.set(0,1.86,.60);bt.castShadow=true;body.add(bt);
 // голова
 head.position.set(0,2.0,0);body.add(head);const hd=new T.Group;hd.position.set(0,.86,.03);head.add(hd);hd.add(ball(0,0,0,1,W,[1,.98,.93]));
 const F=(x,y,k=1)=>[x,y,.93*Math.sqrt(Math.max(0,1-x*x-(y/.98)**2))*k],eyes=[];
 for(const q of[-1,1]){const g=new T.Group,p=F(q*.25,.30);g.position.set(...p);const n=V(p[0],p[1],p[2]/.86).normalize();g.lookAt(n.multiplyScalar(9));g.add(ball(0,0,0,.078,K,[1,1.15,.5]),ball(-.022,.034,.034,.02,WT));hd.add(g);eyes.push(g);
  const c=new T.Group,pc=F(q*.56,.0);c.position.set(...pc);c.lookAt(V(pc[0],pc[1],pc[2]/.86).multiplyScalar(20));c.add(ball(0,0,0,.13,C,[1,.72,.13]));hd.add(c)}
 const n=F(0,.07);hd.add(ball(n[0],n[1],n[2]+.03,.115,N,[1.08,.82,.75]));
 // рот: одна форма. Закрыт: тонкая улыбка, при пении та же улыбка раскрывается вниз. Сетка лежит на поверхности головы
 const NU=40,NV=10,grid=(m,o)=>{const g=new T.BufferGeometry,idx=[];g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array((NU+1)*(NV+1)*3),3));for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j;idx.push(a,a+1,a+NV+1,a+1,a+NV+2,a+NV+1)}g.setIndex(idx);const q=new T.Mesh(g,m);q.frustumCulled=false;q.userData.o=o;hd.add(q);return q};
 const put=(q,f)=>{const P=q.geometry.attributes.position;for(let i=0;i<=NU;i++){const u=Math.sin((i/NU*2-1)*Math.PI/2),[x,y0,y1]=f(u);for(let j=0;j<=NV;j++){const y=y0+(y1-y0)*j/NV,p=F(x,y);P.setXYZ(i*(NV+1)+j,p[0],p[1],p[2]+q.userData.o)}}P.needsUpdate=true;q.geometry.computeVertexNormals()};
 const mouth=grid(mat('#6a2230',.75,{side:T.DoubleSide}),.010),tongue=grid(mat('#ea7a78',.6,{side:T.DoubleSide}),.016);
 const setMouth=(op,rd=0)=>{const w=.35-.05*op-.13*rd*op,cv=.115-.055*op-.05*rd*op,top=u=>-.235+.03*op+cv*u*u,h=.034+.30*op*(1-.12*rd),th=u=>h*Math.pow(Math.max(0,1-u*u),.5+.05*op);
  put(mouth,u=>[u*w,top(u)+.25*th(u)*(1-op)+op*rd*.03*Math.sqrt(1-u*u),top(u)-th(u)]);
  tongue.visible=op>.18;if(tongue.visible)put(tongue,u=>{const k=u*.60,b=top(k)-th(k);return[k*w,b+.020+h*.36*Math.sqrt(Math.max(0,1-u*u)),b+.020]})};setMouth(0);
 // уши
 const E=[[.30,.78,0,.17],[.42,1.30,0,.20],[.72,1.78,0,.26],[1.20,1.98,0,.33],[1.62,1.74,0,.37]],ears={};
 for(const q of[-1,1]){const w=tube(E.map(p=>[p[0]*q,p[1],p[2],p[3]]),W,{flat:.42,seg:56,rad:28});
  // зелёный полумесяц в передней стороне уха
  const IN=[[.66,1.70,.02],[.86,1.90,.10],[1.10,1.99,.155],[1.34,1.97,.185],[1.58,1.84,.17],[1.72,1.66,.05]].map(([x,y,r],i)=>[x*q,y+.02,.115,r]);const gr=tube(IN,G,{flat:.17,seg:40,rad:20});
  const Lx=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let L=0;const S=[0];for(let i=1;i<E.length;i++){L+=Lx(E[i],E[i-1]);S.push(L)}// u вставки пересчитать в u уха
  const gd=gr.geometry.userData,wd=w.geometry.userData,cr=new T.CatmullRomCurve3(E.map(p=>V(p[0]*q,p[1],0)),false,'centripetal'),cp=[];for(let i=0;i<=80;i++)cp.push(cr.getPoint(i/80));gd.u=gd.u.map((_,i)=>{let b=9,k=0;cp.forEach((c,j)=>{const d=Math.hypot(c.x-gd.p0[i*3],c.y-gd.p0[i*3+1]);if(d<b){b=d;k=j}});return k/80});
  {const pa=gd.p0,ga=gr.geometry.attributes.position,rr=u=>{const f=u*4,i=Math.min(3,Math.floor(f)),k=f-i,s=k*k*(3-2*k);return E[i][3]+(E[i+1][3]-E[i][3])*s};for(let i=0;i<gd.u.length;i++){const u=gd.u[i],c=cr.getPoint(u),d=Math.hypot(c.x-pa[i*3],c.y-pa[i*3+1]),r=rr(u),z=.42*Math.sqrt(Math.max(0,r*r-d*d))+(pa[i*3+2]-.115)*.5+.012;pa[i*3+2]=z;ga.setZ(i,z)}gr.geometry.computeVertexNormals();gd.n0=gr.geometry.attributes.normal.array.slice()}
  hd.add(w,gr);ears[q]=[w,gr,[.30*q,.78,0]]}
 // мягкая тень под лапами
 const cs=document.createElement('canvas');cs.width=cs.height=128;const x=cs.getContext('2d'),gd=x.createRadialGradient(64,64,4,64,64,62);gd.addColorStop(0,'rgba(30,20,12,.62)');gd.addColorStop(.5,'rgba(30,20,12,.28)');gd.addColorStop(1,'rgba(30,20,12,0)');x.fillStyle=gd;x.fillRect(0,0,128,128);
 const sh=new T.Mesh(new T.PlaneGeometry(.62,.5).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(cs),transparent:true,depthWrite:false,toneMapped:false}));sh.position.y=.012;sh.renderOrder=2;root.add(sh);
 const mix=(a,b,k)=>a+(b-a)*k;
 // поза: ph фаза шага (1 = два шага, две доли), w сила шага, остальное 0..1
 const pose=o=>{const {ph=0,w=0,wave=0,cheer=0,clap=0,clapK=0,sing=0,blink=0,lookX=0,lookY=0,tilt=0,stomp=0,stompL=0,lift=0,reach=0,t=0,turn=0,sway=0}=o,a=ph*Math.PI*2,s=Math.sin(a),
  hop=Math.abs(Math.sin(a)),// тело выше всего в середине шага, лапа касается пола точно в долю
  sq=Math.pow(1-hop,3)*w;
  hip.position.y=(hop*.17*w+lift)*VK;hip.scale.set(VK*(1+.05*sq),VK*(1-.07*sq),VK*(1+.05*sq));
  const c=Math.cos(a);body.rotation.set(.07*w,c*.13*w,s*.07*w+sway*.12);body.position.x=s*.05*w+sway*.07;
  legs[-1].rotation.x=-c*.85*w-stompL*.9;legs[1].rotation.x=c*.85*w-stomp*.9;
  legs[-1].position.y=.66+Math.max(0,s)*.13*w+stompL*.16;legs[1].position.y=.66+Math.max(0,-s)*.13*w+stomp*.16;
  legs[-1].userData.f.rotation.x=-Math.max(0,-c)*-.2*w+Math.max(0,c)*-.25*w;legs[1].userData.f.rotation.x=Math.max(0,c)*.2*w+Math.max(0,-c)*-.25*w;
  tail.rotation.set(0,(o.wag||0)*Math.sin(t*26)*.5,0);tail.position.x=(o.wag||0)*Math.sin(t*26)*.07;
  const br=Math.sin(t*2.4)*.03;
  for(const q of[-1,1]){const A=arms[q];let rx=(q<0?c:-c)*.95*w*-1,rz=q*(.62+br+.22*w),ry=0;
   rx=mix(rx,-.25,cheer);rz=mix(rz,q*(2.05+.16*Math.sin(t*12.57+q)),cheer);
   if(q===1){rx=mix(rx,-.25,wave);rz=mix(rz,2.0+.30*Math.sin(t*12.57),wave);rx=mix(rx,-1.35,reach);rz=mix(rz,.1,reach)}
   if(clap){rx=mix(rx,-1.25,clap);rz=mix(rz,q*mix(.75,-.34,clapK),clap)}
   A.rotation.set(rx,ry,rz,'ZXY');A.scale.setScalar(1+.16*Math.max(cheer,q===1?wave:0))}
  head.rotation.set(-.05*w+lookY-.10*sing*.5,lookX-c*.10*w,tilt-s*.06*w+sway*.10);
  // уши догоняют тело
  const lag=Math.cos(2*a-.9),el=.20*lag*w+lift*.0,ey=Math.sin(a-.8)*.12*w;for(const q of[-1,1]){const[e,g,b]=ears[q];const ax=-el-.16*w+(o.earX||0),az=ey-q*(.10*lag*w+(o.earZ||0))+Math.sin(t*2.1+q)*.03;bendU(e,ax,az,b);bendU(g,ax,az,b)}
  tails.forEach((m,i)=>bendU(m,-(.25*w+.22*w*Math.sin(2*a-1.2+i*.5))-.03*Math.sin(t*2+i),.10*Math.sin(a-1)*w,i?[-.03,1.82,.5]:[-.05,1.84,.5]));
  eyes.forEach(e=>e.scale.y=Math.max(.08,1-blink));
  setMouth(Math.min(1,Math.max(0,sing)),o.round||0);
  const hh=(hop*.17*w+lift)*VK;sh.material.opacity=Math.max(.25,1-hh*5);sh.scale.setScalar(1+hh*2)};
 pose({});return{root,pose,hip,head,sh}}
