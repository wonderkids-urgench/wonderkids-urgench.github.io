// Кабинет родителя
import * as TY from './toys.js?v=3cc0e34c';
import * as BB from './book.js?v=3cc0e34c';
import * as PK from './peek.js?v=3cc0e34c';
import * as CA from './care.js?v=3cc0e34c';
import * as YD from './yard.js?v=3cc0e34c';import * as QZ from './quiz.js?v=3cc0e34c';
import {$,tg,T,LOGO,I,glyph,NAV,paper,L,t,TODAY,_,pl,esc,som,dot,dow,mo,addD,addM,dimS,dl,my,hm,buz,good,src,api,run,head,open,close,toast,block,field,vals,setBoy} from './lib.js?v=3cc0e34c';
export let DB=null;export const kidNo=()=>kidId;let peek=false;export const setPeek=v=>{peek=v};let kidId=0,mi='',flt='all';
export const nav=()=>[['kid',t.nav[0],NAV[0]],['cal',t.nav[1],NAV[1]],['srv',t.nav4,NAV[2]],['alb',t.nav[2],NAV[3]],['doc',t.dc,NAV[4]]];
export async function load(id=kidId){const care=()=>CA.post('home',{kid:+id}).catch(()=>null),[d,c]=peek&&id==='demo'?[await PK.load(id)]:await Promise.all([peek?PK.load(id):api('parent',{kid:id}),care()]);kidId=id;DB=d;DB.open=new Set(d.open);DB.V=Object.fromEntries(d.visits.map(v=>[v.day,v]));CA.setKid({...d.child,id:+id||0,vis:DB.V[TODAY]},c||d.care||null);setBoy(d.child.sex==='m');mi=mi||TODAY.slice(0,8)+'01'}
const RS={temp:['Температура','Isitma'],bump:['Ушиб или ссадина','Lat yoki shilinish'],belly:['Болит живот','Qorni ogʻridi'],throat:['Горло, кашель, насморк','Tomoq, yoʻtal, tumov'],allergy:['Аллергия','Allergiya'],check:['Плановый осмотр','Rejali koʻrik']};
export const reason=r=>RS[r]?_(...RS[r]):esc(r),reasons=()=>Object.keys(RS).map(k=>[k,_(...RS[k])]);
export const medLine=m=>[reason(m.reason)+(m.temp?(m.reason==='temp'?' ':_(', температура ',', harorat '))+String(m.temp).replace('.',','):''),esc(m.done)].filter(Boolean).join('. ');
const NM={sick:['Болеет','Kasal'],fam:['По семейным обстоятельствам','Oilaviy sabab'],trip:['В отъезде','Safarda']};
export const why=w=>w?(NM[w]?_(...NM[w]):esc(w)):'',whys=()=>Object.keys(NM).map(k=>[k,_(...NM[k])]);

const ord=(s,c)=>DB.orders.find(o=>o.day===s&&o.code===c&&o.s!=='wait');
export function day(s){const v=DB.V[s],x={menu:DB.menu[s],med:DB.med.filter(m=>m.day===s),xs:DB.orders.filter(o=>o.day===s&&o.kind!==3)};
  if(v?.a!=null)return{...x,a:v.a,b:v.b,we:dow(s)>4};
  if(v?.why)return{...x,off:1,why:v.why};
  if(dow(s)>4||s>TODAY||!DB.open.has(s)||s<DB.contract?.date)return s===TODAY?{...x,wait:1}:null;
  return s===TODAY?{...x,wait:1}:{...x,off:1}}
const stat=m=>{let a=0,b=0;for(let d=0;d<dimS(m);d++){const x=day(addD(m,d));if(x&&!x.we&&!x.wait){b++;x.off||a++}}return[a,b]};
const paid=()=>DB.payments.reduce((s,p)=>s+p.sum,0),price=s=>DB.orders.filter(o=>o.s===s).reduce((q,o)=>q+o.price,0),times=f=>DB.orders.filter(o=>o.s!=='wait'&&o.day<=TODAY&&f(o.code)).length;
export function age(b){return TODAY.slice(0,4)-b.slice(0,4)-(TODAY.slice(5)<b.slice(5)?1:0)}
export function cubes(c,pays,act){return `<div class="cubes">${Array.from({length:c.months},(_x,i)=>{const m=addM(c.date,i),s=pays.filter(p=>p.month===m).reduce((q,p)=>q+p.sum,0),z=s>=c.monthly?'ok':s?'part':'',l=`${my(m)}: ${som(s)} / ${som(c.monthly)}`,q=`${z==='ok'?`<i>${I.ok}</i>`:''}${t.ms[mo(m)]}`;return act?`<button class="cu ${z}" data-a="${act}" data-m="${m}" aria-label="${l}">${q}</button>`:`<div class="cu ${z}" role="img" aria-label="${l}">${q}</div>`}).join('')}</div>`}
// К оплате за начавшиеся месяцы; late: только просроченное (за месяц платят с 1 по 10 число)
export const dueNow=(c,p,late)=>{const n=Math.min(c.months,Math.max(0,(TODAY.slice(0,4)-c.date.slice(0,4))*12+mo(TODAY)-mo(c.date)+(late&&TODAY.slice(8)<='10'?0:1)));return Math.max(0,c.monthly*n-p)};
export const by10=()=>{const d=dl(TODAY.slice(0,8)+'10');return _('Оплатить до '+d,d+'gacha toʻlang')};
export const photo=c=>c.photo?`<img class="ph" src="${src(c.photo)}" alt="${esc(c.first)}">`:`<span class="ph no"><svg viewBox="262 34 776 722" aria-hidden="true">${glyph('#F8F1E4')}</svg></span>`;
const dname=o=>o.n?esc(o.n):t.dk[o.k]+(o.k==='contract'&&DB.contract?' № '+esc(DB.contract.no):'');
// Книги садика: родителю путеводитель, сотрудникам ещё и программа. Первой идёт кнопка на языке кабинета
const BK={program:['Программа садика','Bogʻcha dasturi','Цели, календарь и план каждой недели для всех групп.','Barcha guruhlar uchun maqsadlar, taqvim va har haftalik reja.'],family:['Путеводитель для семьи','Oila uchun qoʻllanma','Чего ожидать от садика и как помочь ребёнку расти.','Bogʻchadan nima kutish va bolaning oʻsishiga qanday yordam berish.']};
export const bookCard=(k,b,h,p,small,more='')=>{const ru=`<button class="btn BTN" lang="ru" data-a="dopen" data-u="${esc(b.ru)}">На русском</button>`,uz=`<button class="btn BTN" lang="uz" data-a="dopen" data-u="${esc(b.uz)}">Oʻzbekcha</button>`;
return `<section class="w bk ${k}"><img src="img/book-${k}-${L}.webp" alt=""><div><h2>${h}</h2><p>${p}</p><small>${small}</small></div><div class="duo">${_(ru,uz).replace('BTN','lite')+_(uz,ru).replace('BTN','soft')}</div>${more}</section>`};
export const books=A=>A.map(b=>{const n=BK[b.id];return bookCard(b.id,b,_(n[0],n[1]),_(n[2],n[3]),`PDF, ${_(b.pages+' '+pl(b.pages,'страница','страницы','страниц'),b.pages+' bet')}`)}).join('');
const pr=q=>{const m=Math.min(...q.v.map(v=>v.price));return `${q.v.length>1&&t.from2?t.from2+' ':''}${som(m)}${q.v.length>1&&!t.from2?' dan':''} ${q.kind===3?t.mo:''}`};
const wdn=s=>s===TODAY?t.today:t.wd[dow(s)]+(mo(s)===mo(TODAY)?'':', '+t.ms[mo(s)]);
const cls=q=>'c-'+(q.code||'n'+q.id%3),img=q=>`img/${q.img}.webp`;

// Вонди здоровается и коротко говорит, где сейчас ребёнок
const hello=()=>{const h=new Date(Date.now()+18e6).getUTCHours(),n=esc(DB.child.first),m=DB.child.sex==='m',x=day(TODAY);
const hi=h<5||h>22?_('Здравствуйте!','Assalomu alaykum!'):h<11?_('Доброе утро!','Xayrli tong!'):h<17?_('Добрый день!','Xayrli kun!'):_('Добрый вечер!','Xayrli kech!');
const p=x.b!=null?_(`${n} ${m?'ушёл':'ушла'} домой в ${hm(x.b)}. Приятного отдыха вместе!`,`${n} ${hm(x.b)} da uyga ketdi. Birga maroqli dam oling!`):x.a!=null?_(`${n} в садике с ${hm(x.a)}.${h<17?' Хорошего вам дня!':''}`,`${n} soat ${hm(x.a)} dan bogʻchada.${h<17?' Kuningiz yaxshi oʻtsin!':''}`):x.off||CA.away()?_(`${n} сегодня дома. Ждём в садике!`,`${n} bugun uyda. Bogʻchada kutamiz!`):dow(TODAY)>4?_('Садик сегодня отдыхает. Хороших выходных!','Bogʻcha bugun dam oladi. Dam olish kuningiz maroqli oʻtsin!'):h>16?_('Отметки о приходе сегодня не было.','Bugun kelgani belgilanmadi.'):_(`Как только ${n} придёт в садик, время появится здесь.`,`${n} bogʻchaga kelishi bilan vaqti shu yerda koʻrinadi.`);
return `<section class="w hi"><img src="img/vondi-wave.webp" alt="${_('Зайчик Вонди','Quyoncha Vondi')}"><div><small>${_('Вонди','Vondi')}</small><h2>${hi}</h2><p>${p}</p></div></section>`};

export const W={pick:()=>CA.W.pick(),grow:()=>CA.W.grow(),gbook:()=>CA.W.gbook(),book:()=>BB.list('kid'),page:()=>{BB.setKid({id:kidId,...DB.child});return BB.one()},toys:()=>TY.list('par'),toy:()=>TY.one('par'),
kid(){const c=DB.child,k=DB.contract,p=paid(),m=TODAY.slice(0,8)+'01',[a,b]=stat(m),x=day(TODAY),mon=addD(TODAY,-dow(TODAY)),due=k?dueNow(k,p):0,md=x.med.at(-1);
return `${hello()}<section class="w kid"><svg class="bgw" viewBox="262 34 776 722" aria-hidden="true"><path fill="#fff" d="${LOGO.w}"/></svg>
<div class="r">${photo(c)}<div><h1>${[c.last,c.first,c.middle].filter(Boolean).map(s=>`<span>${esc(s)}</span>`).join('')}</h1><div class="d"><span class="num">${dot(c.born)} · ${t.y(age(c.born))}</span><span>${_('Группа: ','Guruh: ')+c.group[L]}</span></div></div></div>
${k?`<dl class="con"><div><dt>${t.no}</dt><dd class="num">${esc(k.no)}</dd></div><div><dt>${t.date}</dt><dd class="num">${dot(k.date)}</dd></div><div><dt>${t.sum}</dt><dd class="num">${som(k.monthly*k.months)}</dd></div></dl>`:''}</section>
${k?`<section class="w pay"><div class="h"><div><span class="cap">${t.left}</span><div class="big num">${som(Math.max(0,k.monthly*k.months-p))} <small>${t.cur}</small></div></div><div class="done"><span class="cap">${t.paid}</span><b class="num">${som(p)}</b></div></div>
${cubes(k,DB.payments)}${due?`<div class="due"><span>${dueNow(k,p,1)?_('К оплате сейчас','Hozir toʻlash kerak'):by10()}</span><b class="num">${som(due)} ${t.cur}</b></div>`:''}<button class="more" data-a="hist">${t.hist} (${DB.payments.length})</button></section>`:`<section class="w pay"><p>${t.nocon}</p></section>`}
<button class="w att" data-a="cal"><h2>${t.att}</h2><div class="t num">${x.a!=null?hm(x.b??x.a):'–'}</div><p>${x.a!=null?`${x.b!=null?t.went:t.came} ${t.today}`:x.off?t.nob:t.nomark}</p><div class="week">${[0,1,2,3,4].map(i=>{const q=day(addD(mon,i));return `<i class="${q&&!q.wait?q.off?'off':'on':''}">${t.wd[i]}</i>`}).join('')}</div><p style="margin-top:12px">${b?t.inm(L==='ru'?t.mp[mo(m)]:t.mon[mo(m)],a,b):''}</p><img src="img/clock.webp" alt=""></button>
${CA.widgets()}
${YD.widget()}
${QZ.widget()}
<button class="w ext" data-a="tab" data-k="srv"><h2>${t.sv}</h2><div class="t num">${som(price('paid'))}<small> ${t.cur}</small></div><p>${t.xp}</p><p class="ln2">${t.home(times(k=>k==='late'),times(k=>k==='wend'))}</p><img src="img/lamp.webp" alt=""></button>
<button class="w dw" data-a="tab" data-k="doc"><h2>${t.dc}</h2><p>${t.dp}</p><p class="ln2">${t.dn(DB.docs.length+DB.books.length)}</p><img src="img/docs.webp" alt=""></button>
${BB.widget()}
${TY.widget('par')}
<button class="w menu" data-a="day" data-s="${TODAY}"><h2>${t.menu}</h2>${x.menu?`<ul>${x.menu.map((s,i)=>s?`<li><small>${t.meals[i]}</small>${esc(s)}</li>`:'').join('')}</ul>`:`<p style="margin-top:10px">${t.nomenu}</p>`}<img src="img/bowl.webp" alt=""></button>
<div class="two"><button class="w med" data-a="day" data-s="${TODAY}"><img src="img/med.webp" alt=""><h2>${t.med}</h2><p>${md?t.medy+' '+md.t:t.medno}</p></button><button class="w alb" data-a="tab" data-k="alb"><img src="img/album.webp" alt=""><h2>${t.album}</h2><p>${t.al(DB.album.length)}</p></button></div>
<footer class="foot">${block()}<a href="tel:+998884347777">+998 88 434 77 77</a></footer>`},
cal(){const[a,b]=stat(mi),first=addM(DB.contract?.date||TODAY,0);let c='<i></i>'.repeat(dow(mi));
for(let d=0;d<dimS(mi);d++){const s=addD(mi,d),x=day(s);c+=x?`<button class="dy num ${s===TODAY?'now':x.we?'we':x.off?'off':'on'} ${x.med.length?'h':''} ${ord(s,'late')?'lt':''}" data-a="day" data-s="${s}" aria-label="${dl(s)}, ${x.wait?t.nomark:x.we?t.we:x.off?t.k[1]:t.k[0]}">${d+1}</button>`:`<div class="dy num ${s>TODAY&&dow(s)<5?'fut':''}">${d+1}</div>`}
return `<div class="mh"><button class="ar" data-a="mon" data-n="-1" aria-label="${t.prev}" ${mi<=first?'disabled':''}>${I.l}</button><h1>${t.mon[mo(mi)]} ${mi.slice(0,4)}</h1><button class="ar" style="transform:scaleX(-1)" data-a="mon" data-n="1" aria-label="${t.next}" ${mi.slice(0,7)>=TODAY.slice(0,7)?'disabled':''}>${I.l}</button></div>
<section class="w sum"><div class="t num">${a} <small>${t.of} ${b} ${t.days}</small></div><p>${t.miss(b-a)}</p><img src="img/clock.webp" alt=""></section>
<section class="w cal"><div class="g7">${t.wd.map(w=>`<span>${w}</span>`).join('')}${c}</div><div class="key"><span><i style="background:var(--g)"></i>${t.k[0]}</span><span><i style="box-shadow:inset 0 0 0 2px var(--bu)"></i>${t.k[1]}</span><span><i style="background:var(--or)"></i>${t.k[2]}</span><span><i style="background:#FFB9A8;border-radius:50%"></i>${t.k[3]}</span><span><i style="background:var(--ye)"></i>${t.we}</span><span><i style="background:var(--ye);border-radius:50%"></i>${t.lt}</span></div></section>`},
srv(){const late=DB.services.find(q=>q.code==='late'),now=DB.orders.find(o=>o.day===TODAY&&o.code==='late'),can=late&&dow(TODAY)<5;
return `${now||can?`<section class="w eve"><h1>${now?t.todayw:t.svh}</h1><p>${now?_('Продлёнка','Kechki guruh')+'. '+t.st[now.s]:t.svp}</p>${now?now.s==='wait'?`<button class="btn lite" data-a="cancel" data-id="${now.id}">${t.cancel}</button>`:'':`<button class="btn lite" data-a="srv" data-id="${late.id}">${t.stay}</button>`}<img src="img/lamp.webp" alt=""></section>`:''}
<section class="w pay"><span class="cap">${t.xp}</span><div class="big num">${som(price('paid'))} <small>${t.cur}</small></div><span class="cap">${t.xy}</span>
<div class="tri">${[t.cnt.late(times(k=>k==='late')),t.cnt.wend(times(k=>k==='wend')),t.cnt.oth(times(k=>k!=='late'&&k!=='wend'))].map(([n,a,b])=>`<div><b class="num">${n}</b><strong>${a}</strong><span>${b}</span></div>`).join('')}</div>${price('due')?`<div class="due"><span>${t.xdue}</span><b class="num">${som(price('due'))} ${t.cur}</b></div>`:''}</section>
<h2 class="mth">${t.buy}</h2>${DB.services.length?`<div class="cat">${DB.services.map(q=>`<button class="w ${cls(q)}" data-a="srv" data-id="${q.id}"><img src="${img(q)}" alt=""><h2>${esc(q[L])}</h2><p class="num">${pr(q)}</p></button>`).join('')}</div>`:`<p class="cap">${t.nosv}</p>`}
<h2 class="mth">${t.my}</h2>${DB.orders.length?`<ul class="hist card">${DB.orders.map(o=>`<li><div><b>${esc(o[L])}</b><small>${o.kind===3?my(o.day):dl(o.day)}</small>${o.s==='wait'?`<button class="lnk" data-a="cancel" data-id="${o.id}">${t.cancel}</button>`:''}</div><div class="ri"><b class="num">${som(o.price)}</b><small class="s-${o.s}">${t.st[o.s]}</small></div></li>`).join('')}</ul>`:`<p class="cap">${t.nohist}</p>`}`},
alb(){const A=DB.album.filter(p=>flt==='all'||(flt==='v')===p.v),G=[...new Set(A.map(p=>p.d.slice(0,7)))];let n=0;
const c=p=>p.h>p.w*1.15?'t':n++%3?'':'wd';
return `<section class="w ah"><h1>${t.album}: ${esc(DB.child.first)}</h1><p>${t.ahp}</p><img src="img/album.webp" alt=""></section><button class="btn" data-a="how">${t.how}</button>
<div class="seg">${[['all',t.all],['p',t.ph],['v',t.vi]].map(([k,n])=>`<button data-a="flt" data-k="${k}" aria-pressed="${flt===k}">${n}</button>`).join('')}</div>
${G.map(q=>`<h2 class="mth">${my(q+'-01')}</h2><div class="gal">${A.filter(p=>p.d.startsWith(q)).map(p=>`<button class="${c(p)}" data-a="pic" data-id="${p.id}" aria-label="${p.v?t.vi:t.ph}, ${dl(p.d)}">${p.th?`<img src="${src(p.th)}" alt="" loading="lazy">`:''}${p.v?`<span class="pl">${I.play}</span>`:''}</button>`).join('')}</div>`).join('')||(DB.album.length?`<p class="cap">${t.empty}</p>`:`<section class="w vf"><img src="img/vondi-foto.webp" alt=""><h2>${_('Вонди ждёт первый снимок','Vondi birinchi suratni kutmoqda')}</h2><p>${_('Перешлите боту фото из канала садика, и альбом начнётся.','Bogʻcha kanalidagi suratni botga yuboring, albom shundan boshlanadi.')}</p></section>`)}`},
doc(){return `<section class="w dh"><h1>${t.dc}</h1><p>${t.dp}</p><img src="img/docs.webp" alt=""></section>${books(DB.books)}<button class="btn" data-a="dadd">${t.dadd}</button>${docList(DB.docs,dname)}<p class="foot" style="padding-top:4px">${t.dwho}</p>`}};
export const docList=(docs,nm)=>Object.keys(t.dk).map(k=>{const A=docs.filter(o=>o.k===k);return `<section class="fold"><h2 class="mth">${t.dk[k]}</h2>${A.map(o=>`<button class="dcr" data-a="doc" data-id="${o.id}">${o.pdf?paper:`<img src="${src(o.src)}" alt="" loading="lazy">`}<span><b>${nm(o)}</b><small>${t.by[o.by]}, ${dl(o.d)}</small></span></button>`).join('')||(k==='contract'?`<div class="dcr none"><span><b>${t.dnone}</b><small>${t.by.kg.replace('Добавил','Добавит').replace('qoʻshdi','qoʻshadi')}</small></span></div>`:`<button class="dcr none" data-a="dadd" data-k="${k}"><i>+</i><span><b>${t.dnone}</b><small>${t.dadd}</small></span></button>`)}</section>`}).join('');

function dayBox(s){const x=day(s)||{wait:1,med:[],xs:[],menu:DB.menu[s]},end=x.b??Math.max(x.a+20,x.a??0),sp=x.b!=null?x.b-x.a:0,late=x.b>1140,lo=Math.min(420,x.a??420),hi=late?1320:1140,pc=v=>Math.min(100,(v-lo)/(hi-lo)*100);
open($('sheet'),head(dl(s),t.wl[dow(s)])+(x.wait?`<div class="box miss calm" style="margin-top:0"><b>${t.nomark}</b></div>`:x.off?`<div class="box miss" style="margin-top:0"><b>${t.nob}</b>${why(x.why)}</div>`:`<div class="box io" style="margin-top:0"><div class="q"><div>${t.came}<b class="num">${hm(x.a)}</b></div><div>${t.went}<b class="num">${x.b!=null?hm(x.b):'–'}</b></div></div><div class="bar"><i style="left:${pc(x.a)}%;width:${pc(end)-pc(x.a)}%"></i></div><div class="hrs num"><span>${hm(lo)}</span><span>${hm(hi)}</span></div><p style="margin-top:8px">${x.b!=null?t.time(Math.floor(sp/60),sp%60):s===TODAY?t.here[0].toUpperCase()+t.here.slice(1):_('Время ухода не отмечено','Ketgan vaqti belgilanmagan')}</p></div>`)+
`<div class="box mn"><h3>${x.b!=null?t.menud:t.menun}</h3>${x.menu?`<dl>${x.menu.map((q,i)=>q?`<div><dt>${t.meals[i]}</dt><dd>${esc(q)}</dd></div>`:'').join('')}</dl>`:`<p>${t.nomenu}</p>`}<img src="img/bowl.webp" alt=""></div>`+
(x.xs.length?`<div class="box xs"><h3>${t.sv}</h3>${x.xs.map(o=>`<p><b>${esc(o[L])}</b><br>${esc(o['v'+L])}<br><span class="num">${som(o.price)} ${t.cur}</span> · ${t.st[o.s].toLowerCase()}</p>`).join('')}<img src="${img(x.xs[0])}" alt=""></div>`:'')+(x.off||x.wait?'':`<div class="box md"><h3>${t.med}</h3>${x.med.map(m=>`<p><b style="font-weight:600">${t.medy} ${m.t}</b><br>${medLine(m)}</p>`).join('')||`<p>${t.medn}</p>`}<img src="img/med.webp" alt=""></div>`))}
function hist(){open($('sheet'),head(t.hist)+(DB.payments.length?`<ul class="hist">${[...DB.payments].reverse().map(p=>`<li><div><b>${my(p.month)}</b><small class="num">${dot(p.date)}</small></div><b class="num">${som(p.sum)}</b></li>`).join('')}</ul><div class="tot"><span>${t.tot}</span><span class="num">${som(paid())} ${t.cur}</span></div>`:`<p class="cap">${t.nopay}</p>`))}
let pick={};
function dates(q){if(q.kind===3)return[0,1,2,3,4,5].map(m=>addM(TODAY,m));const o=[];for(let i=0;o.length<(q.kind===2?14:8);i++){const s=addD(TODAY,i),e=dow(s)>4;if(q.kind===2||(q.kind===1)===e)o.push(s)}return o}
function srvDraw(first){const q=pick.q,h=head(esc(q[L]))+`<div class="box sv ${cls(q)}"><img src="${img(q)}" alt=""></div>
<h3 class="lb">${t.what}</h3><div class="opt">${q.v.map((v,i)=>`<button data-a="pv" data-n="${i}" aria-pressed="${i===pick.v}"><span>${esc(v[L])}</span><b class="num">${som(v.price)}</b></button>`).join('')}</div>
<h3 class="lb">${t.when}</h3><div class="dts">${dates(q).map(s=>`<button data-a="ps" data-s="${s}" aria-pressed="${s===pick.s}">${q.kind===3?`<b>${my(s)}</b>`:`<b class="num">${+s.slice(8)}</b><small>${wdn(s)}</small>`}</button>`).join('')}</div>
<button class="btn" data-a="order">${t.order} · <span class="num">${som(q.v[pick.v].price)} ${t.cur}</span></button>`;if(first)open($('sheet'),h);else{const x=$('sheet').querySelector('.dts').scrollLeft,y=$('sheet').scrollTop;$('sheet').innerHTML=h;$('sheet').querySelector('.dts').scrollLeft=x;$('sheet').scrollTop=y}}
let dk='birth';
function dform(first){const h=head(t.dadd)+`<h3 class="lb">${t.dkind}</h3><div class="opt">${Object.keys(t.dk).filter(k=>k!=='contract').map(k=>`<button data-a="dk" data-k="${k}" aria-pressed="${k===dk}"><span>${t.dk[k]}</span></button>`).join('')}</div>${dk==='birth'?'':field('name',t.dnm,'',`maxlength="120" placeholder="${t.dnmp}" style="margin-bottom:0"`)}<label class="btn file" style="margin-top:18px">${t.dfile}<input type="file" id="docfile" accept="image/*,application/pdf"></label><p class="cap" style="margin-top:10px;text-align:center">${t.dwho}</p>`;first?open($('sheet'),h):$('sheet').innerHTML=h}
export const badFile=f=>f.size>20*2**20?t.dbig:!['image/jpeg','image/png','image/webp','image/heic','application/pdf'].includes(f.type)?t.dtype:'';
export function docView(o,nm,del){open($('sheet'),head(nm(o),`${t.by[o.by]}, ${dl(o.d)}`)+`<div class="pap">${o.pdf?`<div class="pg"><svg viewBox="0 0 1000 1000" aria-hidden="true"><g transform="translate(500 505) scale(.9) translate(-650 -395)">${glyph('#284E43')}</g></svg><b>${nm(o)}</b><i></i><i></i><i></i><i style="width:60%"></i><small>PDF</small></div>`:`<img src="${src(o.src)}" alt="${nm(o)}">`}</div><button class="btn" style="margin-top:12px" data-a="dopen" data-u="${esc(o.src)}">${t.opn}</button>${del?`<button class="more" style="margin:8px 0 0" data-a="ddel" data-id="${o.id}">${t.del}</button>`:''}`)}
let shown=[],cur=0;
function pic(id){shown=DB.album.filter(p=>flt==='all'||(flt==='v')===p.v);cur=shown.findIndex(p=>p.id===id);if(cur<0){flt='all';shown=DB.album;cur=shown.findIndex(p=>p.id===id)}
open($('view'),`<div class="vh"><p id="vt"></p><button class="x" data-a="close" aria-label="${t.close}">${I.x}</button></div><div class="rail" id="rail">${shown.map(p=>`<div>${p.v?`<video src="${src(p.src)}" ${p.th?`poster="${src(p.th)}"`:''} controls playsinline preload="none"></video>`:`<img src="${src(p.src)}" alt="" loading="lazy">`}</div>`).join('')}</div><div class="vb"><button data-a="go" data-n="-1">${t.prev}</button><button data-a="pdel">${t.del}</button><button data-a="go" data-n="1">${t.next}</button></div>`);
const r=$('rail'),cap=()=>{$('vt').textContent=dl(shown[cur].d)+' '+shown[cur].d.slice(0,4)};r.scrollLeft=cur*r.clientWidth;cap();
r.onscroll=()=>{const i=Math.round(r.scrollLeft/r.clientWidth);if(i!==cur&&shown[i]){r.children[cur].querySelector('video')?.pause();cur=i;cap()}}}
export const go=n=>{const r=$('rail');r.children[Math.max(0,Math.min(shown.length-1,cur+n))].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'})};

export const acts=(ui)=>{const again=async()=>{await load();ui.draw()},act=(a,d,then)=>peek?(close(),toast(_('Это просмотр. У родителя эта кнопка работает.','Bu koʻrish rejimi. Ota-onada bu tugma ishlaydi.'))):run(async()=>{const r=await api(a,d);await again();then?.(r)});
const care=(a,d,then)=>peek?(close(),toast(_('Это просмотр. У родителя эта кнопка работает.','Bu koʻrish rejimi. Ota-onada bu tugma ishlaydi.'))):run(async()=>{const r=await CA.post(a,d);await again();then?.(r)});
return{...TY.acts(ui),...BB.acts(ui),...CA.actsP(ui,care),cal:()=>{mi=TODAY.slice(0,8)+'01';ui.tab('cal')},hist,day:d=>dayBox(d.s),mon:d=>{mi=addM(mi,+d.n);ui.draw();buz()},flt:d=>{flt=d.k;ui.draw()},
srv:d=>{const q=DB.services.find(x=>x.id===+d.id);pick={q,v:0,s:dates(q)[0]};srvDraw(1)},pv:d=>{pick.v=+d.n;srvDraw();buz()},ps:d=>{pick.s=d.s;srvDraw();buz()},
order:()=>{const{q,v,s}=pick;act('order',{kid:kidId,option:q.v[v].id,day:s},r=>{good();$('sheet').innerHTML=head(t.okh,`${esc(q[L])}, ${q.kind===3?my(s).toLowerCase():dl(s)}`)+`<div class="box sv ${cls(q)}"><img src="${img(q)}" alt=""></div><p style="margin:14px 2px">${t.okp}</p><button class="btn" data-a="close">${t.fine}</button><button class="more" style="margin:4px 0 0" data-a="cancel" data-id="${r.id}">${t.cancel}</button>`})},
cancel:d=>act('cancel',{id:+d.id},()=>{close();toast(t.canc)}),
dadd:d=>{dk=d.k||'oth';dform(1)},dk:d=>{dk=d.k;dform()},
doc:d=>{const o=DB.docs.find(q=>q.id===+d.id);docView(o,dname,o.by==='me')},dopen:d=>{const u=new URL(src(d.u),location.href).href;tg?.openLink?tg.openLink(u):window.open(u)},
ddel:d=>act('docDel',{id:+d.id},()=>{close();toast(t.ddel,()=>act('docDel',{id:+d.id,back:1}))}),
file:f=>{const m=badFile(f);if(m)return toast(m);act('docAdd',{kid:kidId,kind:dk,name:dk==='birth'?'':vals().name||f.name.replace(/\.[^.]+$/,'').slice(0,120),file:f},()=>{close();toast(t.dok);good()})},
how:()=>open($('sheet'),head(t.how)+`<ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol><button class="btn" data-a="chan">${t.chan}</button>`),chan:()=>{const u='https://t.me/wonderkids_urgench';tg?.openTelegramLink?tg.openTelegramLink(u):window.open(u)},
pic:d=>pic(+d.id),go:d=>go(+d.n),pdel:()=>{const id=shown[cur].id;act('picDel',{id},()=>{close();toast(t.deld,()=>act('picDel',{id,back:1}))})}}};
