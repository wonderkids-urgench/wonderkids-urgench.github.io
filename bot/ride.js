// «Подъезжаю»: родитель говорит, через сколько будет, воспитатель собирает ребёнка. Данные отдаёт функция Supabase ride
import {$,ME,L,_,esc,buz,good,src,ava,api,run,head,open,close,isOpen,toast} from './lib.js?v=8cc8dcaf';
import {relName} from './care.js?v=8cc8dcaf';
const post=(a,d)=>api(a,d,'ride'),MIN=[5,10,15],TEL='+998884347777';
let R=null,K=null,who=null,off=new Set(),again=null,skew=0;      // родитель: R ответ сервера, K ребёнок {id, sex}, who кто едет, off кого из братьев и сестёр не забираем
let S=null,at=0;                                                 // сотрудники: S список едущих
const clock=r=>{skew=r.now-Date.now();return r},left=r=>Math.ceil((r.eta-Date.now()-skew)/6e4),hh=ms=>new Date(ms+18e6).toISOString().slice(11,16);
const mins=n=>_(n+' мин',n+' daq'),name=x=>[x.rel==='par'&&x.name?'':relName(x.rel||'par'),esc(x.name)].filter(Boolean).join(' ');

// ---------- родитель ----------
// demo: пример в «Войти как родитель», сервера у него нет
export async function load(kid,c,demo){if(K?.id!==kid){who=null;off=new Set()}K={id:kid,sex:c.sex,first:c.first};if(demo){R={here:true,sibs:[],ride:null,parents:[{id:1,name:'',me:true}],trusted:[]};return}R=null;R=await post('home',{kid}).then(clock).catch(()=>null)}
const me=()=>R.parents.find(p=>p.me)||R.parents[0],cur=()=>who?.kind==='t'?R.trusted.find(x=>x.id===who.id):R.parents.find(p=>p.id===who?.id)||me();
const byWho=()=>{const p=cur();return !p||who?.kind!=='t'&&p.me?_('вы','siz'):who?.kind==='t'?name(p):name({...p,rel:'par'})},sibs=()=>R.sibs.filter(s=>!off.has(s.id));
const f=()=>K.sex==='f',step=r=>r.state==='ready'?3:r.state==='seen'?2:1;
function inner(v){if(!R)return'';if(!R.here&&(v?.a!=null||v?.why))return'';
const r=R.ride;if(!r)return `<section class="w rd ${R.here?'':'wait'}"><h2>${_('Подъезжаете?','Yetib kelyapsizmi?')}</h2><p>${R.here?_('Через сколько будете? Воспитатель заранее оденет ребёнка.','Necha daqiqada kelasiz? Tarbiyachi bolani oldindan kiyintiradi.'):_('Кнопки заработают, когда воспитатель отметит, что ребёнок пришёл.','Tarbiyachi bola kelganini belgilagach, tugmalar ishlaydi.')}</p><img src="img/meet.webp" alt=""><div class="rdm">${MIN.map(m=>`<button data-a="rdGo" data-n="${m}"><b class="num">${m}</b>${_('минут','daqiqa')}</button>`).join('')}</div>
${R.here?`<button class="rdw" data-a="rdWho">${_('Забирает: ','Olib ketadi: ')}<b>${byWho()}</b>${sibs().length?`, ${_('вместе с ','birga: ')}<b>${sibs().map(s=>esc(s.first)).join(', ')}</b>`:''} <u>${_('изменить','oʻzgartirish')}</u></button>`:''}</section>`;
const n=left(r),s=step(r),lost=!r.told&&s<2,h=s===3?_(f()?'Одета и ждёт вас':'Одет и ждёт вас','Kiyindi, sizni kutyapti'):r.here?_('Садик знает, что вы у входа','Bogʻcha kirishda ekaningizni biladi'):s===2?_('Воспитатель собирает ребёнка','Tarbiyachi bolani kiyintiryapti'):lost?_('Сообщение не дошло','Xabar yetib bormadi'):_('Воспитателю сообщили','Tarbiyachiga xabar berildi');
return `<section class="w rd on ${s===3?'ok':''}"><h2>${h}</h2><p>${lost?_('Никто из сотрудников не получил его в Telegram. Позвоните в садик.','Xodimlardan hech kim uni Telegramda olmadi. Bogʻchaga qoʻngʻiroq qiling.'):_(`Ждём около ${hh(r.eta)}. Забирает: `,`Soat ${hh(r.eta)} atrofida kutamiz. Olib ketadi: `)+(r.kind==='p'&&r.who===me()?.id&&me().me?_('вы','siz'):name(r))}</p>${r.here?'':`<div class="rdc num">${n>0?`<b>${n}</b>${_('мин','daq')}`:`<b class="s">${_('вот-вот','hozir')}</b>`}</div>`}
<div class="rds" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div>
${lost?`<a class="btn lite" href="tel:${TEL}">${_('Позвонить в садик','Bogʻchaga qoʻngʻiroq')}</a>`:r.here?'':`<button class="btn lite" data-a="rdHere">${_('Я у входа','Men kirishdaman')}</button>`}<div class="rdl"><button data-a="rdWho">${_('Изменить','Oʻzgartirish')}</button><button data-a="rdOff">${_('Пока не еду','Hozircha bormayman')}</button></div></section>`}
let vis=null;export const widget=v=>{vis=v||null;return `<div id="rdp">${inner(vis)}</div>`};
const paint=()=>{const e=$('rdp');if(e)e.innerHTML=inner(vis)};
let pickMin=0;
function sheet(){const r=R.ride,A=[...R.parents.map(p=>['p',p.id,p.me?_('Я','Men'):name({...p,rel:'par'})]),...R.trusted.map(x=>['t',x.id,name(x)])],c=cur(),k=who?.kind||'p';
open($('sheet'),head(r?_('Изменить','Oʻzgartirish'):_('Кто едет за ребёнком','Bolani kim olib ketadi'))+`<h3 class="lb" style="margin-top:0">${_('Забирает','Olib ketadi')}</h3><div class="ch">${A.map(([q,i,l])=>`<button data-a="rdPick" data-k="${q}" data-id="${i}" aria-pressed="${q===k&&i===c?.id}">${l}</button>`).join('')}</div>
<p class="cap" style="margin:10px 2px 0">${_('Бабушку, дядю или водителя можно добавить в разделе «Кто заберёт».','Buvi, amaki yoki haydovchini «Kim olib ketadi» boʻlimida qoʻshish mumkin.')}</p>
${R.sibs.length?`<h3 class="lb">${_('Заодно забираем','Birga olib ketamiz')}</h3><div class="ch">${R.sibs.map(s=>`<button data-a="rdSib" data-id="${s.id}" aria-pressed="${!off.has(s.id)}">${esc(s.first)}</button>`).join('')}</div>`:''}
<h3 class="lb">${_('Через сколько','Necha daqiqada')}</h3><div class="seg">${MIN.map(m=>`<button data-a="rdMin" data-n="${m}" aria-pressed="${m===pickMin}">${mins(m)}</button>`).join('')}</div><button class="btn" style="margin-top:18px" data-a="rdGo">${_('Сообщить садику','Bogʻchaga xabar berish')}</button>`)}
const need=()=>R?.here;
// act у родителя сам не пускает правки в режиме просмотра
export const actsP=(ui,act)=>{const go=(a,d,then)=>act(a,d,r=>{if(isOpen())close();good();then?.(r)});return{
rdGo:d=>{if(!need())return toast(_('Ребёнка сегодня ещё не отметили в садике. Как отметят, кнопка заработает.','Bola bugun hali bogʻchada belgilanmagan. Belgilangach, tugma ishlaydi.'));const m=+d.n||pickMin,c=cur();go('go',{kid:K.id,min:m,kind:who?.kind||'p',...(c&&{who:c.id}),kids:sibs().map(s=>s.id)},r=>{const sk=r.skip?.length?_(` ${r.skip.join(', ')}: этого человека нет в списке, отметьте отдельно.`,` ${r.skip.join(', ')}: bu odam roʻyxatda yoʻq, alohida belgilang.`):'';toast((r.sent?_('Готово, садик получил сообщение.','Tayyor, bogʻcha xabarni oldi.'):_('Сообщение никому не дошло, позвоните в садик.','Xabar hech kimga bormadi, bogʻchaga qoʻngʻiroq qiling.'))+sk)})},
rdWho:()=>{if(!need())return;const r=R.ride;if(r)who={kind:r.kind,id:r.who};pickMin=r?MIN.find(m=>m>=left(r))||15:10;sheet()},rdPick:d=>{who={kind:d.k,id:+d.id};sheet();buz()},rdSib:d=>{const i=+d.id;off.has(i)?off.delete(i):off.add(i);sheet();buz()},rdMin:d=>{pickMin=+d.n;sheet();buz()},
rdHere:()=>go('here',{kid:K.id},r=>toast(r.sent?_('Воспитатель знает, что вы у входа.','Tarbiyachi kirishda ekaningizni biladi.'):_('Сообщение не дошло, позвоните в садик.','Xabar bormadi, bogʻchaga qoʻngʻiroq qiling.'))),
rdOff:()=>go('off',{kid:K.id},()=>toast(_('Отменили, садик предупреждён.','Bekor qilindi, bogʻcha ogohlantirildi.')))}};
export const send=post,onAgain=fn=>{again=fn};

// ---------- сотрудники ----------
export async function loadStaff(){S=await post('list').then(clock).catch(()=>null);at=Date.now()}
const gn=id=>ME.groups.find(g=>g.id===id)?.[L]||'',teach=()=>ME.staff?.role==='teacher';
const card=r=>{const n=left(r),F=r.sex==='f';return `<div class="cr ${r.state==='ready'?'ok':''} ${r.here?'ed':''}"><div class="ct">${r.photo?`<img class="av" src="${src(r.photo)}" alt="">`:ava({id:r.kid,first:r.first})}<div><b>${esc(r.last+' '+r.first)}</b><small>${teach()?'':gn(r.group_id)+'. '}${_('Забирает: ','Olib ketadi: ')}${name(r)}</small></div><div class="rdt num">${r.here?`<b class="s">${_('у входа','kirishda')}</b>`:n>0?`<b>${n}</b>${_('мин','daq')}`:`<b class="s">${_('вот-вот','hozir')}</b>`}</div></div>
${r.state==='go'?`<button class="btn or" data-a="rdSet" data-id="${r.kid}" data-k="seen">${_('Собираем','Kiyintiryapmiz')}</button>`:r.state==='seen'?`<button class="btn" data-a="rdSet" data-id="${r.kid}" data-k="ready">${_(F?'Одета, ждёт у выхода':'Одет, ждёт у выхода','Kiyindi, chiqishda kutyapti')}</button>`:teach()?`<button class="btn soft" data-a="went" data-id="${r.kid}">${_(F?'Ушла домой':'Ушёл домой','Uyga ketdi')}</button>`:`<p class="cap">${_(F?'Одета и ждёт у выхода':'Одет и ждёт у выхода','Kiyindi, chiqishda kutyapti')}</p>`}</div>`};
const rows=()=>S?.rides.length?`<h2 class="mth">${_('Едут за детьми','Bolalarni olishga kelishyapti')}</h2>${S.rides.map(card).join('')}`:'';
export const staffW=()=>`<div id="rdl">${rows()}</div>`;
export const actsS=ui=>({rdSet:d=>run(async()=>{const r=await post('set',{kid:+d.id,s:d.k});await loadStaff();const e=$('rdl');if(e)e.innerHTML=rows();good();if(d.k==='ready')toast(r.sent?_('Родителям ушло сообщение.','Ota-onaga xabar ketdi.'):_('Отмечено. Сообщение родителям не дошло.','Belgilandi. Ota-onaga xabar bormadi.'))})});

// Пока экран открыт, новости приходят сами: раз в 15 секунд, если кто-то едет, иначе раз в полминуты (только у сотрудников)
let busy=false;
async function tick(){if(busy||document.hidden||isOpen()||document.body.classList.contains('busy'))return;busy=true;try{
if($('rdl')&&S&&Date.now()-at>(S.rides.length?14e3:29e3)){const old=new Set(S.rides.map(r=>r.kid+':'+r.here)),n=await post('list').then(clock);at=Date.now();if(!$('rdl')||isOpen())return;S=n;$('rdl').innerHTML=rows();const q=S.rides.filter(r=>!old.has(r.kid+':'+r.here));if(q.length){good();toast(q.map(r=>r.first+': '+(r.here?_('приехали','kelishdi'):_('едут','kelishyapti'))).join(', '))}}
else if($('rdp')&&R?.ride){const id=K.id,was=R.ride.state,n=await post('home',{kid:id}).then(clock);if(!$('rdp')||K.id!==id||isOpen())return;const gone=!n.here;R=n;if(gone)return void again?.();paint();if(n.ride&&n.ride.state!==was)good()}
}catch{}finally{busy=false}}
setInterval(tick,15e3);document.addEventListener('visibilitychange',()=>{at=0;tick()});
