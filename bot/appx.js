// Экраны приложения на телефоне: «Сегодня», «Вместе», страничка ребёнка, оплата, уведомления, настройки.
// Загружаются только когда страницу открыл app/ (есть window.WK_APP). Остальное берётся из тех же файлов, что и у бота
import * as P from './parent.js?v=6ba87ed7';
import * as CA from './care.js?v=6ba87ed7';
import * as RD from './ride.js?v=6ba87ed7';
import * as YD from './yard.js?v=6ba87ed7';
import * as QZ from './quiz.js?v=6ba87ed7';
import * as BB from './book.js?v=6ba87ed7';
import {$,I,LOGO,glyph,ME,L,t,TODAY,_,pl,esc,som,dot,dow,mo,addD,dl,my,hm,buz,good,src,api,run,head,open,close,toast,block} from './lib.js?v=6ba87ed7';
const AP=window.WK_APP,IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('appx.css'+new URL(import.meta.url).search,import.meta.url).href;document.head.append(css);
let ui=null,who=[],cur='';
const nowM=()=>Math.floor((Date.now()+18e6)%864e5/6e4),name=()=>esc(P.DB.child.first),f=()=>P.DB.child.sex==='f',im=(n,c='')=>`<img src="${/\//.test(n)?n:`img/${n}.webp`}" alt="" class="${c}">`;
const sv=(d,w=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={bell:sv('<path d="M6 10a6 6 0 0112 0c0 5 2 6 2 7H4c0-1 2-2 2-7M10 20.500c1 1 3 1 4 0"/>'),r:sv('<path d="M9 4l8 8-8 8"/>',2.8)};
const g=d=>`<g transform="translate(1.4 1.4) scale(1.05)" stroke-width="2">${d}</g>`;
const TB=[['day','Сегодня','Bugun','<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5"/>'],['cal','Календарь','Taqvim','<rect x="3" y="4.500" width="18" height="16.500" rx="4.500"/><path d="M8 2.500v4M16 2.500v4M8 14l3 2.800 5-5.300"/>'],['alb','Альбом','Albom','<rect x="2.500" y="6.500" width="15" height="14.500" rx="4"/><path d="M7 3h10.500A4 4 0 0121.500 7v9.500M3 17l4.500-4.300 4 3.800 2-1.800 4 3.500"/>'],['tog','Вместе','Birga','<path d="M3 11l9-7.500L21 11M5.500 9.500V17a3.500 3.500 0 003.500 3.500h6a3.500 3.500 0 003.500-3.500V9.500"/><path d="M12 16.500s-3-1.700-3-3.700a1.600 1.600 0 013-.8 1.600 1.600 0 013 .8c0 2-3 3.700-3 3.700z"/>'],['kid','','','<circle cx="12" cy="14" r="6.800"/><path d="M8.300 8C6.500 5.500 6.500 2.800 8 2.500s2.700 2 2.800 4.700M15.700 8c1.800-2.500 1.800-5.200.3-5.500s-2.700 2-2.800 4.700M9.800 13.500v.1M14.200 13.500v.1M10 16.500c1.200 1 2.800 1 4 0"/>']];
export const nav=()=>TB.map(([k,r,u,i])=>[k,`<span>${k==='kid'?name():_(r,u)}</span>`,g(i)]);
const UP={toys:'tog',toy:'tog',book:'tog',page:'tog',quiz:'tog',yard:'tog',pick:'kid',grow:'kid',gbook:'kid',srv:'kid',doc:'kid',pay:'kid'};
const tabOf=k=>UP[k]||k;
export {tabOf as cur};
const back=k=>`<button class="bkb" data-a="tab" data-k="${k}">${I.l}<span>${k==='kid'?name():_('Вместе','Birga')}</span></button>`;

// ---------- день ребёнка ----------
// Распорядок группы: [минута, цвет, текст, предмет, что происходит, подпись, как назвать в ленте]. Это план, а не отметка воспитателя, и экран так и говорит
const RT=[
[540,'#F2BC45','#22302A','bowl',['Завтрак','Nonushta'],0],
[570,'#284E43','#F8F1E4','shelf',['Занятия по выбору','Tanlagan ishi'],['Ребёнок сам берёт материал с полки','Bola javondan buyumni oʻzi oladi']],
[675,'#BBD9DF','#22302A','tree',['Прогулка','Sayr'],['Двор и игровая зона','Hovli va oʻyin maydonchasi']],
[750,'#F2BC45','#22302A','bowl',['Обед','Tushlik'],1],
[780,'#8A2E44','#F8F1E4','bed',['Тихий час','Uyqu vaqti'],['До 15:30','15:30 gacha']],
[930,'#CFDFCF','#22302A','treef',['Полдник','Ikkinchi tushlik'],2],
[950,'#E98538','#22302A','abacus',['Творчество и проекты','Ijod va loyihalar'],['Рисование, театр, проект','Rasm, teatr, loyiha']],
[1010,'#284E43','#F8F1E4','meet',['Ждёт вас','Sizni kutyapti'],['Прогулка и встреча с вами. Садик до 17:30','Sayr va siz bilan uchrashuv. Bogʻcha 17:30 gacha']]];
let T=null,D=null;      // T: минута под шариком, null значит «сейчас»
const pick=s=>CA.state()?.picked?.find(p=>p.day===s);
const pname=p=>p&&p.kind==='p'&&!p.name?'':esc(p?.name||'');
const sub=q=>typeof q==='number'?esc(D.x.menu?.[q]||''):_(...q);
function build(){const x=P.day(TODAY)||{wait:1,med:[],xs:[],menu:P.DB.menu[TODAY]},n=nowM(),late=x.xs.some(o=>o.code==='late'&&o.s!=='wait'),in_=x.a!=null&&x.b==null;
const end=Math.max(1080,x.b!=null?x.b+10:0,late?1320:0,in_&&n>1080?Math.min(n+20,1320):0),bg=Math.min(450,x.a!=null?x.a-10:450);
const kind=x.a!=null?'day':CA.away()||x.off&&x.why?'off':dow(TODAY)>4?'we':n>=1050?'none':'day';
return{x,n,late,end,bg,kind}}
function phase(m){const{x,n,late}=D,nm=name();
if(x.a==null&&m<=n)return n<600?['#F2BC45','#22302A','sun',_('Доброе утро','Xayrli tong'),_(`Как только ${nm} придёт, время появится здесь`,`${nm} kelishi bilan vaqti shu yerda koʻrinadi`)]:['#F2BC45','#22302A','clock',_('Ещё не отметили','Hali belgilanmagan'),_('Воспитатель отметит приход, и время появится здесь','Tarbiyachi belgilaganda vaqti shu yerda koʻrinadi')];
if(x.a!=null&&m<x.a)return['#F2BC45','#22302A','sun',_('Утро','Tong'),_(`${f()?'Пришла':'Пришёл'} в ${hm(x.a)}`,`${hm(x.a)} da keldi`)];
if(x.b!=null&&m>=x.b){const w=pname(pick(TODAY));return['#284E43','#F8F1E4','meet',_('Уже дома','Uyda'),_(`${f()?'Ушла':'Ушёл'} в ${hm(x.b)}${w?`, встречает ${w}`:''}`,`${hm(x.b)} da ketdi${w?`, olib ketdi: ${w}`:''}`)]}
if(x.a!=null&&m<x.a+20&&m<540)return['#E98538','#22302A','vondi-wave',_('В садике','Bogʻchada'),_(`${f()?'Пришла':'Пришёл'} в ${hm(x.a)}`,`Soat ${hm(x.a)} da keldi`),'v'];
if(m>=1050)return late?['#1D3B32','#F8F1E4','lamp',_('На продлёнке','Kechki guruhda'),_('Вечер в садике','Kech bogʻchada')]:['#284E43','#F8F1E4','meet',_('Ждёт вас','Sizni kutyapti'),_('Садик работает до 17:30','Bogʻcha 17:30 gacha ishlaydi')];
const r=RT.filter(r=>r[0]<=m).at(-1);if(!r)return['#E98538','#22302A','vondi-wave',_('В садике','Bogʻchada'),_('Встреча и свободная игра','Kutib olish va erkin oʻyin'),'v'];
return[r[1],r[2],r[3],_(...r[4]),sub(r[5]),'',1]}
const still=()=>{const n=name(),a=CA.state()?.abs.find(a=>a.d1<=TODAY&&a.d2>=TODAY);return D.kind==='we'?['#F2BC45','#22302A','sun',_('Выходной','Dam olish kuni'),_('Садик отдыхает. Хорошего дня вместе!','Bogʻcha dam oladi. Birga maroqli dam oling!')]:D.kind==='off'?['#8A2E44','#F8F1E4','bed',_('Сегодня дома','Bugun uyda'),CA.wording(a?a.reason:D.x.why)]:['#BBD9DF','#22302A','vondi-oops',_('Отметки нет','Belgi yoʻq'),_(`Сегодня ${n} без отметки о приходе`,`Bugun ${n} kelgani belgilanmadi`),'v']};
const pct=m=>`calc(24px + (100% - 48px)*${((m-D.bg)/(D.end-D.bg)).toFixed(4)})`;
function events(){const{x,n}=D,A=[];
if(x.a!=null)A.push({m:x.a,o:'vondi-wave',c:'#F4C59A',h:f()?_('Пришла в садик','Bogʻchaga keldi'):_('Пришёл в садик','Bogʻchaga keldi'),s:_('Отметка воспитателя','Tarbiyachi belgisi')});
if(x.b!=null){const w=pname(pick(TODAY));A.push({m:x.b,o:'meet',c:'#F7DFA2',h:f()?_('Ушла домой','Uyga ketdi'):_('Ушёл домой','Uyga ketdi'),s:w?_('Забирает: ','Olib ketmoqda: ')+w:_('Отметка воспитателя','Tarbiyachi belgisi')})}
for(const q of x.med){const[h,m]=q.t.split(':');A.push({m:h*60+ +m,o:'med',c:'#F3CFC6',h:t.med,s:P.medLine(q)})}
if(x.a!=null)for(const r of RT.slice(0,-1))if(r[0]>=x.a&&(x.b==null||r[0]<x.b))A.push({m:r[0],o:r[3],c:{'#284E43':'#CFDFCF','#8A2E44':'#E8C7CC','#F2BC45':'#F7DFA2','#BBD9DF':'#CFE3E6','#E98538':'#F4C59A'}[r[1]]||r[1],h:_(...r[4]),s:sub(r[5]),p:1});
return A.sort((a,b)=>a.m-b.m)}
const li=(e,nx)=>`<li class="${nx?'nx':''}"><span class="pi" style="--c:${e.c}">${im(e.o)}</span><span><time class="num">${hm(e.m)}</time><b>${nx?_('Дальше: ','Keyin: ')+e.h.toLowerCase():e.h}</b><small>${[e.s,e.p?_('по распорядку','tartib boʻyicha'):''].filter(Boolean).join(' · ')}</small></span></li>`;
let last='';
function paint(force){if(!$('xh'))return;D=build();const m=T??D.n,p=D.kind==='day'?phase(Math.max(D.bg,Math.min(D.end,m))):still();if(force)last='';
$('xh').style.setProperty('--hc',p[0]);$('xh').style.setProperty('--ht',p[1]);AP.tint?.(p[0]);
$('xst').innerHTML=`<h1>${p[3]}</h1><p>${p[6]?_('По распорядку. ','Tartib boʻyicha. '):''}${p[4]}</p>`;const k=p[2]+(p[5]||'');if(last!==k){last=k;$('xo').innerHTML=im(p[2],'x-obj '+(p[5]||''))}
const b=$('xb');if(b){b.setAttribute('aria-valuetext',hm(m)+', '+p[3]);if(T==null)b.value=D.n}$('xbk').innerHTML=T==null?'':`<button class="x-back num" data-a="xnow">${hm(T)} · ${_('к сейчас','hozirga')}</button>`;
const E=events(),past=E.filter(e=>e.m<=m).reverse(),nx=D.x.b!=null&&T==null?null:E.find(e=>e.m>m);$('xe').innerHTML=(nx?li(nx,1):'')+past.map(e=>li(e)).join('')||`<li class="nx"><span class="pi" style="--c:#F7DFA2">${im('sun')}</span><span><b>${_('Пока тихо','Hozircha jim')}</b><small>${_('Отметки дня появятся здесь','Kun belgilari shu yerda koʻrinadi')}</small></span></li>`}
const chips=()=>who.length>1?`<div class="ch scrollx who1 x-who1">${who.map(([k,l])=>`<button data-a="as" data-k="${k}" aria-pressed="${+k===+P.kidNo()&&k!=='staff'}">${l}</button>`).join('')}</div>`:'';
const due=()=>{const k=P.DB.contract,p=P.DB.payments.reduce((s,p)=>s+p.sum,0);return k?[P.dueNow(k,p),P.dueNow(k,p,1),p]:[0,0,0]};
function dayW(){T=null;D=build();const c=P.DB.child,late=P.DB.services.find(q=>q.code==='late'),ord=D.x.xs.find(o=>o.code==='late'),[d,old]=due(),A=P.DB.album.filter(p=>p.d===TODAY),hrs=[];
for(let h=8;h*60<=D.end;h+=2)if(h*60>=D.bg)hrs.push(h);
return `<section class="x-hero ${D.kind==='day'?'':'x-st'}" id="xh"><div class="x-who">${P.photo(c)}<span>${name()}<small>${_(t.wl[dow(TODAY)][0].toUpperCase()+t.wl[dow(TODAY)].slice(1)+', '+dl(TODAY),dl(TODAY)+', '+t.wl[dow(TODAY)])}</small></span><button class="x-bell" data-a="xnews" aria-label="${_('Новости','Yangiliklar')}">${IC.bell}${fresh()?'<i></i>':''}</button></div>
<div class="x-stt" id="xst"></div><span id="xo"></span><span id="xbk"></span>${D.kind==='day'?`<div class="x-way"><div class="x-plank">${events().map(e=>`<b class="${e.m>D.n?'nx':''}" style="left:${pct(e.m)}"></b>`).join('')}<input type="range" id="xb" min="${D.bg}" max="${D.end}" step="2" value="${D.n}" aria-label="${_('Время дня','Kun vaqti')}"></div><div class="x-hrs num">${hrs.map(h=>`<span style="left:${pct(h*60)}">${h}</span>`).join('')}</div></div>`:''}</section>
${chips()}<div class="x-qa"><button data-a="absOpen">${im('vondi-oops')}${CA.state()?.abs.length?_('Предупредили','Xabar berilgan'):_('Не придёт','Kelmaydi')}</button><button data-a="tab" data-k="pick">${im('key')}${_('Кто заберёт','Kim olib ketadi')}</button>${late&&!ord&&dow(TODAY)<5?`<button data-a="srv" data-id="${late.id}">${im('lamp')}${_('Продлёнка','Kechki guruh')}</button>`:`<button data-a="tab" data-k="srv">${im('lamp')}${t.nav4}</button>`}</div>
${RD.widget(P.DB.V[TODAY])}${ask()}${d?`<button class="w x-due" data-a="tab" data-k="pay">${im('orange')}<span>${old?_('К оплате сейчас','Hozir toʻlash kerak'):P.by10()}<strong class="num">${som(d)} ${t.cur}</strong></span>${IC.r}</button>`:''}
${A.length?`<h2 class="mth">${_('Снимки дня','Kun suratlari')}</h2><div class="x-phs">${A.slice(0,3).map(p=>`<button data-a="pic" data-id="${p.id}" aria-label="${_('Открыть снимок','Suratni ochish')}">${p.th?`<img src="${src(p.th)}" alt="">`:''}${p.v?`<span class="pl">${I.play}</span>`:''}</button>`).join('')}</div>`:''}
<h2 class="mth">${_('День по часам','Kun soatma-soat')}</h2><ul class="x-ev" id="xe"></ul>`}

// ---------- вместе ----------
const CH=[['den','#F2BC45','Один день ребёнка','Bolaning bir kuni','Что происходит с утра до вечера','Ertalabdan kechgacha nimalar boʻladi'],['dni','#E98538','Первые дни в садике','Bogʻchadagi birinchi kunlar','Как привыкнуть без долгих слёз','Uzoq yigʻisiz qanday koʻnikish mumkin'],['kak','#CFDFCF','Вместо «Как дела?»','«Ishlar qalay?» oʻrniga','Пять вопросов на пять вечеров','Besh oqshomga besh savol'],['god','#284E43','Как растёт ребёнок','Bola qanday oʻsadi','Что умеет и как помочь дома','Nimani biladi va uyda qanday yordam berish'],['eda','#F2BC45','Еда, сон и здоровье','Ovqat, uyqu va salomatlik','Когда приводить, а когда нет','Qachon olib kelish, qachon uyda qoldirish'],['uch','#E98538','Зачем переливать воду','Suv quyish nega kerak','Как дело готовит руку к письму','Oddiy ish qoʻlni yozuvga tayyorlaydi']];
const togW=()=>`<h1 class="x-big">${_('Вместе','Birga')}</h1>${YD.widget()}<div class="two x-two"><button class="w x-half x-bu" data-a="quiz"><h2>${_('Крути-ка!','Aylantir!')}</h2><p>${_('Викторина для всей семьи','Butun oila uchun viktorina')}</p>${im('quiz/ru.webp')}</button><button class="w x-half x-sky" data-a="tab" data-k="toys"><h2>${_('Игрушки Монтессори','Montessori oʻyinchoqlari')}</h2>${im('shelf')}</button></div><h2 class="mth">${_('Живая книга','Jonli kitob')}</h2><div class="x-chs">${CH.map(c=>`<button data-a="bkOpen" data-k="${c[0]}" style="--c:${c[1]};${c[1]==='#284E43'?'--k:#F8F1E4':''}"><img src="book/${c[0]}-s.webp" alt="" loading="lazy"><span><b>${_(c[2],c[3])}</b>${_(c[4],c[5])}</span></button>`).join('')}</div>`;

// ---------- ребёнок ----------
const row=(a,h,s,i='',r=IC.r)=>`<button class="x-row" ${a}>${i}<span><b>${h}</b>${s?`<small>${s}</small>`:''}</span>${r}</button>`;
function kidW(){const c=P.DB.child,k=P.DB.contract,C=CA.state(),p=due()[2],ords=P.DB.orders.filter(o=>o.s==='wait').length;
return `${chips()}<section class="w x-kid"><svg viewBox="262 34 776 722" aria-hidden="true">${glyph('#F8F1E4')}</svg><div class="x-k1">${P.photo(c)}<div><h1>${name()}<br>${esc(c.last)}</h1><p>${t.y(P.age(c.born))}<br>${_('Группа: ','Guruh: ')+esc(c.group[L])}</p></div></div>${k?`<div class="x-con"><span><small>${_('Договор','Shartnoma')}</small><b class="num">№ ${esc(k.no)}</b></span><span><small>${t.sum}</small><b class="num">${som(k.monthly*k.months)}</b></span></div>`:''}</section>
<button class="w x-pay" data-a="tab" data-k="pay"><div><h2>${_('Оплата','Toʻlov')}</h2><span>${k?_('оплачено ','toʻlandi: ')+`<b class="num">${som(p)}</b>`:t.nocon}</span></div>${k?P.cubes(k,P.DB.payments):''}</button>
<div class="two x-two">${[['grow','x-sa',_('Дневник роста','Oʻsish kundaligi'),C?.grow.length?_(`Записей: ${C.grow.length}`,`${C.grow.length} ta yozuv`):'','kids'],['doc','x-ye',t.dc,t.dn(P.DB.docs.length+P.DB.books.length),'docs']].map(tile).join('')}</div><div class="two x-two">${[['srv','x-or',t.sv,ords?_('Ждут ответа: ','Javob kutmoqda: ')+ords:'','lamp'],['pick','x-sky',_('Кто заберёт','Kim olib ketadi'),C?.trusted.length?_(`Родители и ещё ${C.trusted.length}`,`Ota-ona va yana ${C.trusted.length}`):'','key']].map(tile).join('')}</div>
<div class="x-li">${row('data-a="xset"',_('Настройки','Sozlamalar'),_('Уведомления, вход, язык','Bildirishnoma, kirish, til'))}<a class="x-row" href="tel:+998884347777"><span><b>${_('Позвонить в садик','Bogʻchaga qoʻngʻiroq')}</b><small class="num">+998 88 434 77 77</small></span>${IC.r}</a></div><footer class="foot">${block()}</footer>`}
const tile=x=>`<button class="w x-tile ${x[1]}" data-a="tab" data-k="${x[0]}"><h2>${x[2]}</h2>${x[3]?`<p>${x[3]}</p>`:''}${im(x[4])}</button>`;
function payW(){const k=P.DB.contract,[d,old,p]=due();return `${back('kid')}<h1 class="x-big">${_('Оплата','Toʻlov')}</h1>${k?`<section class="w pay"><span class="cap">${t.left}</span><div class="big num">${som(Math.max(0,k.monthly*k.months-p))} <small>${t.cur}</small></div>${P.cubes(k,P.DB.payments)}</section>${d?`<section class="w x-or"><h2>${old?_('К оплате сейчас','Hozir toʻlash kerak'):P.by10()}</h2><div class="x-sum num">${som(d)} ${t.cur}</div><p>${_('Платить с 1 по 10 число, в садике. Администрация отметит оплату, и она появится здесь.','Toʻlov har oyning 1–10-sanalarida bogʻchada. Maʼmuriyat toʻlovni belgilaydi va u shu yerda koʻrinadi.')}</p></section>`:`<section class="w x-sa"><h2>${_('Всё оплачено','Hammasi toʻlangan')}</h2><p>${_('За начавшиеся месяцы долга нет.','Boshlangan oylar uchun qarz yoʻq.')}</p></section>`}`:`<section class="w pay"><p>${t.nocon}</p></section>`}
<h2 class="mth">${t.hist}</h2>${P.DB.payments.length?`<ul class="hist card">${[...P.DB.payments].reverse().map(p=>`<li><div><b>${my(p.month)}</b><small class="num">${dot(p.date)}</small></div><b class="num">${som(p.sum)}</b></li>`).join('')}</ul>`:`<p class="cap">${t.nopay}</p>`}`}
export const W=new Proxy({day:dayW,tog:togW,kid:kidW,pay:payW,cal:()=>P.W.cal()+`<button class="btn" data-a="absOpen">${_('Предупредить, что не придёт','Kelmasligini xabar qilish')}</button>`,srv:()=>back('kid')+P.W.srv(),doc:()=>back('kid')+P.W.doc()},{get:(o,k)=>o[k]||P.W[k]});

// ---------- новости за две недели ----------
function news(){const A=[],from=addD(TODAY,-13),B=P.DB,add=(d,s,o,h,x,a)=>{if(d>=from&&d<=TODAY)A.push({d,s,o,h,x,a})};
for(const v of B.visits){const a=`data-a="xday" data-s="${v.day}"`;if(v.a!=null)add(v.day,hm(v.a).padStart(5,'0'),'vondi-wave',f()?_('Пришла в садик','Bogʻchaga keldi'):_('Пришёл в садик','Bogʻchaga keldi'),'',a);if(v.b!=null)add(v.day,hm(v.b).padStart(5,'0'),'meet',f()?_('Ушла домой','Uyga ketdi'):_('Ушёл домой','Uyga ketdi'),pname(pick(v.day)),a)}
for(const m of B.med)add(m.day,m.t.padStart(5,'0'),'med',t.med,P.medLine(m),`data-a="xday" data-s="${m.day}"`);
for(const q of CA.state()?.grow||[])if(!q.home)add(q.day,'','kids',_('Дневник роста','Oʻsish kundaligi'),esc(q[L]),'data-a="tab" data-k="grow"');
const P1={};for(const p of B.album)P1[p.d]=(P1[p.d]||0)+1;for(const d in P1)add(d,'','vondi-foto',_('В альбоме','Albomda'),_(`${P1[d]} ${pl(P1[d],'снимок','снимка','снимков')}`,`${P1[d]} ta surat`),'data-a="tab" data-k="alb"');
for(const p of B.payments)add(p.date,'','green',_('Оплата принята','Toʻlov qabul qilindi'),`${my(p.month)}, ${som(p.sum)} ${t.cur}`,'data-a="tab" data-k="pay"');
return A.sort((a,b)=>a.d+a.s<b.d+b.s?1:-1).slice(0,40)}
const NK=()=>'wk-news-'+P.kidNo(),nkey=()=>{const A=news();return A.length?A[0].d+A[0].s+A.filter(x=>x.d===A[0].d).length:''},fresh=()=>{try{return nkey()&&localStorage[NK()]!==nkey()}catch{return false}};
function newsBox(){const A=news();try{localStorage[NK()]=nkey()}catch{}document.querySelector('.x-bell i')?.remove();
open($('sheet'),head(_('Новости','Yangiliklar'),_('За две недели','Ikki hafta ichida'))+(A.length?`<div class="x-li">${A.map(n=>row(n.a,n.h,n.x,im(n.o),`<small class="num">${n.d===TODAY?n.s.replace(/^0/,'')||t.today:n.d===addD(TODAY,-1)?_('вчера','kecha'):dl(n.d)}</small>`)).join('')}</div>`:`<p class="cap">${_('Пока ничего нового.','Hozircha yangilik yoʻq.')}</p>`))}

// ---------- уведомления ----------
const PK_='wk-push',KD=[['in','Пришёл и ушёл','Keldi va ketdi'],['med','Запись в медпункте','Tibbiyot xonasidagi yozuv'],['grow','Страница в дневнике роста','Kundalikdagi yangi sahifa'],['ord','Ответ по услугам','Xizmatlar boʻyicha javob'],['pay','Напомнить об оплате','Toʻlovni eslatish'],['yard','Ответы в «Нашем дворе»','«Bizning hovli»dagi javoblar']];
const can=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window,prefs=()=>{try{return JSON.parse(localStorage[PK_])}catch{return null}},save=p=>{try{p?localStorage[PK_]=JSON.stringify(p):localStorage.removeItem(PK_)}catch{}};
const un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt()),call=(a,d)=>api(a,d,'push');
const on=()=>can()&&Notification.permission==='granted'&&!!prefs();
async function join(p){const reg=await navigator.serviceWorker.ready,{key}=await call('key');let s=await reg.pushManager.getSubscription();
if(s&&new Uint8Array(s.options.applicationServerKey||[]).join()!==un(key).join()){await s.unsubscribe();s=null}
s=s||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:un(key)});const j=s.toJSON();await call('sub',{endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth,lang:L,prefs:p});save(p)}
const sync=()=>on()&&!AP.demo&&join(prefs()).catch(()=>0);
export const lang=()=>{sync()};
// Разрешение телефон спрашивает только в ответ на нажатие, поэтому спрашиваем первым делом
async function enable(){if(AP.demo)return toast(_('В пробном режиме уведомлений нет.','Sinov rejimida bildirishnomalar yoʻq.'));if(!can())return toast(_('Сначала установите приложение на экран телефона.','Avval ilovani telefon ekraniga oʻrnating.'));const r=await Notification.requestPermission();if(r!=='granted'){close();if(cur==='day')ui.draw();return toast(_('Телефон не разрешил. Включить можно в настройках телефона.','Telefon ruxsat bermadi. Telefon sozlamalarida yoqish mumkin.'))}
const ok=await run(async()=>{await join(prefs()||{});return true});if(ok){good();if($('sheet').classList.contains('o'))setBox();if(cur==='day')ui.draw();toast(_('Уведомления включены.','Bildirishnomalar yoqildi.'))}}
async function drop(){try{const s=await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();if(s){await call('unsub',{endpoint:s.endpoint}).catch(()=>0);await s.unsubscribe()}}catch{}save(null)}
const ask=()=>{let no;try{no=localStorage['wk-push-no']}catch{}return !can()||AP.demo||on()||no||Notification.permission==='denied'?'':`<section class="w x-ask">${im('vondi-foto')}<div><h2>${_('Сообщать, когда пришла и ушла?','Kelgani va ketganini aytaymi?').replace('пришла и ушла',f()?'пришла и ушла':'пришёл и ушёл')}</h2><div><button class="btn" data-a="xpush">${_('Включить','Yoqish')}</button><button class="x-no" data-a="xno">${_('Не сейчас','Hozir emas')}</button></div></div></section>`};

// ---------- настройки ----------
const sw=(a,k,o,h)=>`<button class="x-row" role="switch" aria-checked="${o}" data-a="${a}" data-k="${k}"><span>${h}</span><i class="x-sw"></i></button>`;
function setBox(){const p=prefs()||{},par=!!ME.kids.length,no=can()&&Notification.permission==='denied';
open($('sheet'),head(_('Настройки','Sozlamalar'))+(par?`<h3 class="lb" style="margin-top:0">${_('Уведомления','Bildirishnomalar')}</h3>${on()?`<div class="x-li">${KD.map(([k,r,u])=>sw('xkind',k,p[k]!==false,_(r,u))).join('')}</div><button class="more" data-a="xoff">${_('Выключить все','Hammasini oʻchirish')}</button>`:no?`<p class="cap">${IOS?_('Телефон их запретил. Откройте «Настройки» телефона, «Уведомления», Wonder Kids и включите.','Telefon ruxsat bermagan. Telefon sozlamalarida «Уведомления» (Notifications), Wonder Kids boʻlimini yoqing.'):_('Телефон их запретил. Нажмите и держите значок Wonder Kids, затем «О приложении» и «Уведомления».','Telefon ruxsat bermagan. Wonder Kids belgisini bosib turing, keyin ilova haqida boʻlimida bildirishnomalarni yoqing.')}</p>`:`<button class="btn" data-a="xpush">${_('Включить уведомления','Bildirishnomalarni yoqish')}</button>`}`:'')
+`<h3 class="lb">${_('Вход','Kirish')}</h3><div class="x-li">${AP.lock?.can?sw('xface','',AP.lock.on,IOS?_('Открывать по Face ID','Face ID bilan ochish'):_('Открывать отпечатком или лицом','Barmoq izi yoki yuz bilan ochish')):''}<div class="x-row"><span>${_('Язык','Til')}</span><div class="lang">${['ru','uz'].map(l=>`<button data-l="${l}" aria-pressed="${l===L}">${l==='ru'?'Русский':'Oʻzbekcha'}</button>`).join('')}</div></div><button class="x-row x-out" data-a="xout"><span>${_('Выйти','Chiqish')}</span></button></div>`)}
export const A={xnow:()=>{T=null;paint();buz()},xnews:newsBox,xset:setBox,xday:d=>{close();PA.day(d)},xpush:enable,xno:()=>{try{localStorage['wk-push-no']='1'}catch{}document.querySelector('.x-ask')?.remove()},
xkind:d=>run(async()=>{const p=prefs()||{};p[d.k]=p[d.k]===false;await join(p);document.querySelector(`[data-a=xkind][data-k=${d.k}]`)?.setAttribute('aria-checked',p[d.k]);buz()}),xoff:()=>run(async()=>{await drop();setBox()}),
xface:()=>run(async()=>{const r=AP.lock.on?(AP.lock.off(),true):await AP.lock.set();if(r)good();else toast(_('Не получилось. Проверьте, что на телефоне включена защита экрана.','Boʻlmadi. Telefonda ekran himoyasi yoqilganini tekshiring.'));setBox()}),
xout:()=>run(async()=>{if(!AP.demo)await drop();await AP.out()})};
let PA={};
export function init(u){ui=u;PA=P.acts(u);$('app').classList.add('ax');
const b=document.createElement('button');b.className='x-gear';b.dataset.a='xset';b.innerHTML=sv('<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>');b.setAttribute('aria-label',_('Настройки','Sozlamalar'));$('app').querySelector('.top').append(b);
$('app').addEventListener('input',e=>{if(e.target.id!=='xb')return;const v=+e.target.value,o=T;T=Math.abs(v-nowM())<6?null:v;if(o!==T)paint()});
$('app').addEventListener('change',e=>{if(e.target.id==='xb')buz()});
setInterval(()=>{if(cur==='day'&&T==null&&!document.hidden)paint()},3e4);setTimeout(sync,4e3)}
// После отрисовки любого экрана: день раскрашиваем, у игрушек и книги кнопка «назад» ведёт в «Вместе»
export function after(k,w,m){who=w;cur=k;if(k==='day')return paint(1);AP.tint?.('#F8F1E4');if(k==='toys'||k==='book'){const b=$('scr').querySelector('.bkb');if(b)b.outerHTML=back('tog')}else if(k==='pick'||k==='grow'){const s=$('scr').querySelector('.bkb span');if(s)s.textContent=P.DB.child.first}}
