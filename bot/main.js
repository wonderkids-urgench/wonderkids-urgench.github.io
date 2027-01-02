import {$,tg,mark,glyph,LOGO,ME,L,t,_,esc,api,run,open,close,isOpen,setLang,setMe,setBoy,toast,block,head} from './lib.js?v=8cc8dcaf';
import * as P from './parent.js?v=8cc8dcaf';
import * as S from './staff.js?v=8cc8dcaf';
import * as TY from './toys.js?v=8cc8dcaf';
import * as BB from './book.js?v=8cc8dcaf';
import * as PK from './peek.js?v=8cc8dcaf';
import * as CA from './care.js?v=8cc8dcaf';
import * as YD from './yard.js?v=8cc8dcaf';
import * as QZ from './quiz.js?v=8cc8dcaf';
let mode='',tab='',at=0,back=null;           // mode: staff, id ребёнка или peek (руководитель смотрит как родитель)
let X=null;                                  // экраны приложения на телефоне (appx.js), в боте и на сайте их нет
const V=()=>mode==='staff'?S:X||P,H=()=>X?'day':'kid';
const ui={cur:()=>tab,draw,tab:k=>show(k),peek:id=>peek(id)};
const PA=P.acts(ui),SA=S.acts(ui),ctx=()=>YD.setMode({staff:mode==='staff',peek:mode==='peek'},ME.groups,mode==='staff'||mode==='peek'?null:P.DB?.album);
const YA=YD.init({draw,home:()=>run(async()=>{await YD.boot();YD.leave();tab=mode==='staff'?S.home():X?'tog':'kid';if(mode==='staff')await S.load(tab);draw(1);return true}),enter:k=>run(async()=>{ctx();await YD.enter(k);tab='yard';at=Date.now();draw(1);return true})});
function draw(top){if(!mode)return;if(tab==='quiz'){$('peek').hidden=true;navs();return QZ.draw()}const yard=tab==='yard',v=V(),n=v.nav(),who=yard?[]:[...(ME.staff?[['staff',S.roleName(ME.staff.role)]]:[]),...ME.kids.map(k=>[k.id,esc(k.first)])];
  $('peek').hidden=mode!=='peek';if(mode==='peek')$('peek').innerHTML=PK.bar(P.DB);$('app').classList.toggle('par',!!X&&mode!=='staff');$('scr').innerHTML=(who.length>1&&mode!=='peek'&&(!X||mode==='staff')?`<div class="ch scrollx who1">${who.map(([k,l])=>`<button data-a="as" data-k="${k}" aria-pressed="${String(k)===String(mode)}">${l}</button>`).join('')}</div>`:'')+(ctx(),yard?YD.view():v.W[tab]());if(top)$('scr').scrollTop=0;$('scr').classList.toggle('still',!top);
  $('sub').textContent=mode==='staff'?S.roleName(ME.staff.role):'Kindergarten';
  X?.after(mode==='staff'?'':tab,who,mode);
  if(yard){const[c,h]=YD.nav();$('nav').hidden=false;$('nav').style.gridTemplateColumns=`repeat(${c},minmax(0,1fr))`;$('nav').innerHTML=h;return}
  navs(n)}
function navs(n=V().nav()){
  $('nav').hidden=n.length<2;$('nav').style.gridTemplateColumns=`repeat(${n.length||1},minmax(0,1fr))`;
  $('nav').innerHTML=n.map(([k,l,i])=>`<button data-a="tab" data-k="${k}" ${k===(X&&mode!=='staff'?X.cur(tab):/^toys?$/.test(tab)?n.some(x=>x[0]==='toys')?'toys':n[0][0]:/^(book|page)$/.test(tab)?n.some(x=>x[0]==='books')?'books':n[0][0]:/^(pick|grow|gbook|diary|quiz)$/.test(tab)?n[0][0]:tab)?'aria-current="page"':''}><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>${l}</button>`).join('')}
async function show(k){close();YD.leave();QZ.leave();TY.reset();BB.reset();$('toast').classList.remove('o');return run(async()=>{if(mode==='staff')await S.load(k);tab=k;at=Date.now();draw(1);return true})}
async function as(m){return run(async()=>{const k=m==='staff'?S.home():H();QZ.leave();if(m==='staff')await Promise.all([S.load(k),YD.boot(),QZ.boot()]);else{P.setPeek(false);await Promise.all([P.load(+m),YD.boot(),QZ.boot()])}mode=String(m);tab=k;at=Date.now();draw(1);return true})}
// Викторина: своя страница поверх кабинета, id это игра из сообщения бота
async function quiz(id){if(mode==='peek')return toast(_('Это просмотр. У родителя эта кнопка работает.','Bu koʻrish rejimi. Ota-onada bu tugma ishlaydi.'));return run(async()=>{await QZ.enter(ui,id);tab='quiz';at=Date.now();draw();return true})}
// Просмотр глазами родителя: те же экраны, менять ничего нельзя. Выход возвращает на экран, откуда вошли
async function peek(id){return run(async()=>{const from=mode==='staff'?tab:back;P.setPeek(true);try{await Promise.all([P.load(id==='demo'?id:+id),YD.boot()])}catch(e){P.setPeek(false);throw e}back=from;close();TY.reset();BB.reset();mode='peek';tab=H();at=Date.now();draw(1);return true})}
async function unpeek(){return run(async()=>{const k=back||S.home();await S.load(k);P.setPeek(false);close();TY.reset();BB.reset();mode='staff';tab=k;at=Date.now();draw(1);return true})}
function gate(kind){mode='';P.setPeek(false);$('peek').hidden=true;setBoy(false);$('nav').hidden=true;const x={
  phone:[_('Здравствуйте!','Assalomu alaykum!'),_('Я Вонди, зайчик Wonder Kids. Отправьте свой номер телефона: мы сверим его с договором и откроем ваш кабинет.','Men Vondiman, Wonder Kids quyonchasi. Telefon raqamingizni yuboring. Uni shartnoma bilan solishtirib, kabinetingizni ochamiz.'),`<button class="btn or" data-a="share">${_('Отправить мой номер','Raqamimni yuborish')}</button>`],
  none:[_('Номера нет в списке','Raqam roʻyxatda yoʻq'),_(`Номер ${esc(ME?.phone||'')} не найден. Позвоните в садик, и мы его добавим.`,`${esc(ME?.phone||'')} raqami topilmadi. Bogʻchaga qoʻngʻiroq qiling, uni qoʻshamiz.`),`<a class="btn or" href="tel:+998884347777">+998 88 434 77 77</a><button class="more" data-a="start">${_('Проверить ещё раз','Yana tekshirish')}</button>`],
  bot:[_('Откройте через бота','Bot orqali oching'),_('Кабинет работает внутри Telegram: так мы знаем, что это вы.','Kabinet Telegram ichida ishlaydi: shunda bu siz ekaningizni bilamiz.'),''],
  net:[_('Нет связи','Aloqa yoʻq'),_('Проверьте интернет и попробуйте ещё раз.','Internetni tekshirib, qayta urinib koʻring.'),`<button class="btn or" data-a="start">${_('Попробовать ещё раз','Qayta urinish')}</button>`]}[kind];gate.k=kind;
  $('scr').innerHTML=`<section class="w gate"><img src="img/vondi-${kind==='phone'||kind==='bot'?'wave':'oops'}.webp" alt=""><h1>${x[0]}</h1><p>${x[1]}</p>${x[2]}</section><footer class="foot">${block()}${kind==='none'?'':'<a href="tel:+998884347777">+998 88 434 77 77</a>'}</footer>`}
let go=location.search;
async function start(){
  if(!tg?.initData){gate('bot');return false}
  const off=Promise.race([TY.load(),new Promise(r=>setTimeout(r,3000))]);let m;try{m=await api('me')}catch(e){gate(e.code==='auth'?'bot':'net');return false}
  setMe(m);if(m.lang&&m.lang!==L)setLang(m.lang);
  if(!m.linked){gate('phone');return false}if(!m.staff&&!m.kids.length){gate('none');return false}
  await off;
  // Кнопка из сообщения бота открывает сразу нужный экран: ?go=grow&kid=12
  const q=new URLSearchParams(go);go='';const k=m.kids.find(k=>String(k.id)===q.get('kid')),to=q.get('go');
  if(k&&(X?/^(day|cal|alb|srv|doc|kid|pay|grow|pick)$/:/^(grow|pick)$/).test(to)&&await as(k.id)!==false)return to==='day'?true:show(to);
  if(k&&to==='ride'&&await as(k.id)!==false)return true;
  if(to==='yard'){const st=m.staff&&(q.get('tab')==='care'||!m.kids.length);if(await as(st?'staff':m.kids[0].id)!==false&&await YA('enter',{k:q.get('tab')==='care'?'care':'feed'})!==false&&+q.get('post'))return YA('one',{id:q.get('post')});return}
  if(to==='ords'&&/^(admin|director)$/.test(m.staff?.role)&&await as('staff')!==false)return show('ords');
  const ok=await as(m.staff?'staff':m.kids[0].id);return ok!==false&&to==='quiz'?quiz(+q.get('game')||0):ok}
// Номер приходит боту отдельным сообщением, поэтому ждём несколько секунд
async function share(){if(!tg?.requestContact)return toast(_('Обновите Telegram или отправьте номер в чате с ботом.','Telegramni yangilang yoki raqamni bot chatida yuboring.'));
  tg.requestContact(async ok=>{if(!ok)return;for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,900));try{const m=await api('me');if(m.linked)return start()}catch{}}toast(_('Номер ещё не пришёл. Попробуйте ещё раз.','Raqam hali kelmadi. Qayta urinib koʻring.'))})}
const common={tab:d=>show(d.k),close,as:d=>as(d.k),peek:d=>peek(d.id),unpeek,share,start,quiz:()=>quiz()};
$('app').addEventListener('click',e=>{if(tab==='yard'&&YD.tap(e)||tab==='quiz'&&QZ.tap(e))return;const l=e.target.closest('[data-l]');if(l){TY.reset();BB.reset();setLang(l.dataset.l);if(ME?.linked)api('lang',{lang:L}).catch(()=>0);X?.lang();close();mode==='peek'?run(async()=>{await P.load();draw()}):mode?draw():gate(gate.k);return}
  if(e.target.id==='veil')return close();const y=e.target.closest('[data-y]');if(y)return YA(y.dataset.y,y.dataset,y);const b=e.target.closest('[data-a]');if(!b)return;const f=common[b.dataset.a]||X?.A[b.dataset.a]||(mode==='staff'?SA:PA)[b.dataset.a]||PA[b.dataset.a];f?.(b.dataset)});
$('app').addEventListener('change',e=>{if(/^y(mf|av)$/.test(e.target.id)&&e.target.files.length)return YD.files(e.target);const f=e.target.files?.[0];if(!f)return;e.target.id==='carefile'?CA.picked(f):e.target.id==='docfile'?PA.file(f):S.file(e.target.id,f);e.target.value=''});
$('app').addEventListener('input',e=>YD.typing(e.target)||S.typing(e.target));
$('app').addEventListener('scroll',YD.scrolled,true);
addEventListener('keydown',e=>{if(e.key==='Escape')close();if($('view').classList.contains('o')&&/Arrow(Left|Right)/.test(e.key))P.go(e.key==='ArrowLeft'?-1:1)});
// Вернулись в окно через минуту или позже: перечитываем, вдруг садик что-то отметил
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode&&!isOpen()&&!/^(toy|page|gbook)$/.test(tab)&&Date.now()-at>6e4){at=Date.now();if(tab==='quiz')return QZ.wake();if(tab==='yard')return void YD.again().then(r=>r&&draw()).catch(()=>0);(mode==='staff'?S.load(tab):P.load()).then(()=>draw()).catch(()=>0)}});
document.querySelector('.top .mark').innerHTML=mark;
$('splash').innerHTML=`<svg viewBox="240 12 820 766"><path class="ln" pathLength="1" d="${LOGO.w}"/><g class="fl">${glyph('#F8F1E4')}</g></svg>`;
if(tg){tg.ready();tg.expand();for(const f of['setHeaderColor','setBackgroundColor','setBottomBarColor'])try{tg[f]?.('#F8F1E4')}catch{}tg.disableVerticalSwipes?.();tg.BackButton?.onClick(close)}
let l0;try{l0=localStorage.wkLang}catch{}setLang(l0||(tg?.initDataUnsafe?.user?.language_code==='ru'?'ru':'uz'));
if(window.WK_APP)window.WK_APP.go=q=>{go='?'+q;return start()};    // нажали на уведомление, а приложение уже открыто
Promise.all([(window.WK_APP?import('./appx.js?v=8cc8dcaf').then(m=>{X=m;X.init(ui)}):Promise.resolve()).then(start),new Promise(r=>setTimeout(r,1350))]).finally(()=>$('splash').classList.add('bye'));
