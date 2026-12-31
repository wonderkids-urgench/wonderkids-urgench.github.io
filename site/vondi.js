// Зайчик Вонди: бумажная аппликация из отдельных деталей на шарнирах. Рисунок повторяет карточку персонажа.
const P='#FDFBF6',G='#0F6B38',B='#8C1537',SH='rgba(74,48,24,.2)';
const part=(d,f=P)=>`<path d="${d}" fill="${SH}" transform="translate(5 8)"/><path d="${d}" fill="${f}"/>`;
const EAR='M-31 8C-32 -30 -62 -66 -112 -66C-156 -66 -196 -40 -204 -76C-210 -116 -168 -158 -112 -156C-40 -154 24 -84 32 4Z';
const EARIN='M-46 -66C-62 -84 -88 -92 -112 -86C-138 -78 -152 -58 -176 -58C-182 -92 -150 -122 -112 -120C-80 -116 -58 -94 -46 -66Z';
const ARM='M-20 -16C-4 -28 14 -22 20 -8C24 26 24 74 20 104C16 128 -16 128 -22 106C-28 74 -30 16 -20 -16Z';
const LEG='M-22 -14L20 -14C22 20 22 44 24 58C40 58 58 62 60 78C61 94 54 100 42 100L-14 100C-24 100 -28 94 -27 84C-25 50 -24 20 -22 -14Z';
const LEAF='M0 -14C30 -34 74 -30 104 -8C78 20 34 26 0 14C-10 6 -10 -6 0 -14Z';
const j=(n,x,y,s,f='')=>`<g transform="translate(${x} ${y})${f}"><g data-j="${n}">${s}</g></g>`;
export const SVG=`<svg viewBox="-20 90 620 870" aria-hidden="true"><g data-j="all">
${j('la',222,694,part(ARM))}${j('ra',356,694,part(ARM),' scale(-1 1)')}
${j('ll',250,850,part(LEG),' scale(-1 1)')}${j('rl',328,850,part(LEG))}
${part('M246 640C232 700 194 750 196 806C198 862 238 884 290 884C342 884 382 862 384 806C386 750 348 700 334 640Z')}
<g transform="translate(290 640)"><g data-j="head">
${j('le',-52,-292,part(EAR)+`<path d="${EARIN}" fill="${G}"/>`)}${j('re',52,-292,part(EAR)+`<path d="${EARIN}" fill="${G}"/>`,' scale(-1 1)')}
${part('M0 -312C90 -312 157 -243 157 -157C157 -70 88 -4 0 -4C-88 -4 -157 -70 -157 -157C-157 -243 -90 -312 0 -312Z')}
<g data-j="face"><g data-j="eyes"><ellipse cx="-30" cy="-211" rx="7" ry="9" fill="#22252A"/><ellipse cx="28" cy="-213" rx="7" ry="9" fill="#22252A"/></g>
<path d="M-62 -158C-52 -72 56 -72 66 -160M2 -168V-94" fill="none" stroke="#3B2318" stroke-width="6.5" stroke-linecap="round"/><ellipse cx="1" cy="-175" rx="16" ry="13" fill="#F4512C"/></g></g></g>
${part('M232 622C268 640 312 640 348 622L354 660C314 676 266 676 228 660Z',B)}${j('t1',282,652,part(LEAF,B))}${j('t2',282,656,part(LEAF,B))}
<circle cx="293" cy="656" r="22" fill="${SH}"/><circle cx="291" cy="652" r="22" fill="#F5B81E"/></g></svg>`;
const N=['all','la','ra','ll','rl','head','le','re','face','eyes','t1','t2'],all=[],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=(a,b,t)=>a+(b-a)*t;
export function vondi(el,o={}){el.innerHTML=SVG;const J={};for(const n of N)J[n]=el.querySelector(`[data-j="${n}"]`);
const v={el,J,walk:0,cheer:0,wave:0,up:0,air:0,look:0,phase:0,c:{w:0,ch:0,wv:0,up:0,air:0,lk:0,ear:0,ev:0},...o};all.push(v);return v}
let last=performance.now();
function draw(now){requestAnimationFrame(draw);const dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;
for(const v of all){if(!v.on&&!v.el.offsetParent)continue;if(v.on===false)continue;const c=v.c,e=calm?1:1-Math.exp(-dt*11);
if(v.tick)v.tick(v);
c.w=mix(c.w,Math.min(1,v.walk),e);c.ch=mix(c.ch,v.cheer,e);c.wv=mix(c.wv,v.wave,e);c.air=mix(c.air,v.air,e);c.lk=mix(c.lk,v.look,e);
v.phase+=dt*11*(.35+Math.min(1.3,v.walk));const s=calm?0:Math.sin(v.phase),br=calm?0:Math.sin(t*2.1);
// уши догоняют движение, как на пружине
const goal=c.air*26-c.w*8;c.ev+=((goal-c.ear)*140-c.ev*9)*dt;c.ear+=c.ev*dt;const R=(n,a,x='')=>v.J[n].setAttribute('transform',`rotate(${a.toFixed(2)})${x}`);
R('le',c.ear+br*2);R('re',c.ear-br*2.4);
const wv=calm?0:Math.sin(t*9)*14;
R('la',mix(38+br*2,142+(calm?0:Math.sin(t*11)*9),c.ch)+s*30*c.w+c.air*30*(1-c.ch));
R('ra',mix(mix(38-br*2,142+(calm?0:Math.sin(t*11+1)*9),c.ch),132+wv,c.wv*(1-c.ch))-s*30*c.w+c.air*30*(1-c.ch));
R('ll',s*32*c.w+c.air*24);R('rl',s*32*c.w+c.air*16);
R('head',c.lk*5+s*3*c.w+br*1.2);v.J.face.setAttribute('transform',`translate(${(c.lk*20).toFixed(1)} ${(-v.up*22).toFixed(1)})`);
const bl=calm?1:(t+v.phase*.02)%3.7<.13?.12:1;v.J.eyes.setAttribute('transform',`translate(0 ${-212*(1-bl)}) scale(1 ${bl})`);
R('t1',38+br*4-c.w*20*(1+s*.4)-c.air*50);R('t2',82+br*3-c.w*14*(1-s*.4)-c.air*60);
v.J.all.setAttribute('transform',`translate(0 ${(-Math.abs(s)*14*c.w).toFixed(1)}) rotate(${(s*2.4*c.w).toFixed(2)} 290 950)`)}}
requestAnimationFrame(draw);
