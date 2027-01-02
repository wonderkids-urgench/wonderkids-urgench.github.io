// Кабинет на сайте. Экраны те же, что в боте: страница берёт их из ../bot/, поэтому новые функции бота появляются здесь сами.
// Вход: номер, код от бота, дальше длинный ключ (90 дней). Ключ меняется на подпись, которой живёт час, её и ждут функции бота.
import {vondi} from '../site/vondi.js';
const TRY=new URLSearchParams(location.search).has('proba');   // пробный кабинет с выдуманной семьёй, см. proba.js
const KEY='wk-key',BASE=window.WK_API.replace(/bot$/,''),raw=window.fetch.bind(window),$=i=>document.getElementById(i),T=(r,u)=>window.L==='uz'?u:r;
let key=null;try{key=localStorage.getItem(KEY)}catch{}
const post=async d=>{const r=await raw(BASE+'web',{method:'POST',body:JSON.stringify(d)});return r.json()};
const bad=c=>Object.assign(new Error(c),{code:c});

// ---- подпись на час, обновляется заранее
let init='',till=0,job=null;
const fresh=()=>Date.now()<till?init:(job??=(async()=>{try{const r=await post({a:'init',s:key});if(r.error==='auth'){drop();throw bad('auth')}if(r.error)throw bad('net');init=r.init;till=Date.now()+Math.max(60,r.left-600)*1e3;return init}finally{job=null}})());
const drop=()=>{key=null;init='';till=0;try{localStorage.removeItem(KEY)}catch{}};
const home=()=>{drop();location.reload()};
async function start(){
  if(!TRY)await fresh();
  // Язык, который человек сам выбрал на сайте, важнее сохранённого в боте. Остальным оставляем язык бота
  let mine=0;if(!TRY)try{mine=localStorage.getItem('wk-lang-mine');localStorage.removeItem('wk-lang-mine')}catch{}if(mine)await raw(BASE+'bot',{method:'POST',body:JSON.stringify({a:'lang',init,lang:window.L})}).catch(()=>0);
  const go=u=>window.open(u,'_blank',u.startsWith('blob:')?'':'noopener'),none=()=>{};
  window.Telegram={WebApp:{get initData(){return TRY?'proba':init},initDataUnsafe:{user:{language_code:window.L}},ready:none,expand:none,openLink:go,openTelegramLink:go,BackButton:{show:none,hide:none,onClick:none}}};
  if(!TRY)window.fetch=async(u,o)=>{if(typeof u!=='string'||!o?.body||!u.startsWith(BASE)||!/^(bot|toys|care|ride|yard|quiz|peek|leads)$/.test(u.slice(BASE.length)))return raw(u,o);
    let i;try{i=await fresh()}catch(e){if(e.code==='auth')home();throw e}
    let b=o.body;if(b instanceof FormData)b.set('init',i);else if(typeof b==='string')b=JSON.stringify({...JSON.parse(b),init:i});
    const r=await raw(u,{...o,body:b});if(r.status===401)till=0;return r};
  const doc=new DOMParser().parseFromString(await(await raw('../bot/index.html',{cache:'no-cache'})).text(),'text/html'),app=doc.querySelector('.app');if(!app)throw bad('net');
  if(TRY)(await import('./proba.js?v=r1de0001')).proba(app,new URL('../',location.href).href);
  const css=[...doc.querySelectorAll('link[rel=stylesheet]')].map(l=>l.getAttribute('href')).filter(h=>!/^https?:/.test(h)),js=[...doc.querySelectorAll('script[src]')].filter(s=>!/^https?:/.test(s.getAttribute('src')));
  const at=new URL('../bot/',location.href).href;
  const wide=document.createElement('link');wide.rel='stylesheet';wide.href=new URL('desk.css?v=c1a7e20b',location.href).href;
  await Promise.all([...css.map(h=>{const l=document.createElement('link');l.rel='stylesheet';l.href=at+h;return l}),wide].map(l=>new Promise(ok=>{l.onload=l.onerror=ok;document.head.append(l)})));
  const b=document.createElement('base');b.href=at;document.head.prepend(b);
  $('lcss').disabled=true;$('login').remove();document.body.prepend(app);
  const out=document.createElement('button');out.className='exit';out.innerHTML='<span lang="ru">Выйти</span><span lang="uz">Chiqish</span>';out.onclick=async()=>{if(TRY)return leave(new URL('../',at).href);const s=key;drop();try{await post({a:'out',s})}catch{}location.href=new URL('../',at).href};
  app.querySelector('.top').append(out);
  for(const s of js){if(TRY&&/config\.js/.test(s.getAttribute('src')))continue;   // адрес сервера пробному кабинету не нужен
    const n=document.createElement('script');n.src=at+s.getAttribute('src');if(s.type)n.type=s.type;n.async=false;document.body.append(n)}
}

// ---- вход
const VL=vondi($('vl')),VR=vondi($('vr'),{on:false,walk:1.3,look:1});let joy=0;
VL.tick=v=>{const two=!$('st2').hidden;v.cheer=joy;v.wave=two||joy?0:1;v.up=two?1:0;v.look=two?-.6:0};
window.RUN=ms=>{const vh=innerHeight,vw=innerWidth,h=Math.min(vh*.42,vw*.7),s=h/281;VR.on=true;VR.el.style.visibility='visible';VR.el.animate([{transform:`translate(${-h}px,${vh-h*1.02}px) scale(${s})`},{transform:`translate(${vw+h*.3}px,${vh-h*1.02}px) scale(${s})`}],{duration:ms,easing:'linear'}).finished.then(()=>{VR.on=false;VR.el.style.visibility='hidden'})};
const ERR={phone:['Введите номер полностью.','Raqamni toʻliq kiriting.'],slow:['Слишком много попыток. Подождите 10 минут.','Urinishlar koʻp boʻldi. 10 daqiqa kuting.'],code:['Код не подошёл. Проверьте цифры.','Kod mos kelmadi. Raqamlarni tekshiring.'],old:['Этот код больше не действует. Запросите новый.','Bu kod endi ishlamaydi. Yangisini oling.'],net:['Нет связи. Проверьте интернет и попробуйте ещё раз.','Aloqa yoʻq. Internetni tekshirib, qayta urinib koʻring.']};
const err=(e,c)=>{$(e).textContent=c?T(...(ERR[c]||ERR.net)):''};
let id='',phone='',busy=false,next=0;
const D=[...document.querySelectorAll('.dig i')],code=$('code');
const paint=()=>{const v=code.value;D.forEach((d,i)=>{d.textContent=v[i]||'';d.className=v[i]?'o':i===v.length?'n':''})};
const wait=()=>{const n=Math.ceil((next-Date.now())/1e3),b=$('again');b.disabled=n>0;b.textContent=n>0?T(`Новый код через ${n} с`,`Yangi kod: ${n} s`):T('Прислать новый код','Yangi kod yuborish')};setInterval(()=>$('st2')&&!$('st2').hidden&&wait(),500);
const words=()=>{const s=$('sent');if(!s)return;s.textContent=T(`Если номер ${phone} есть в списке садика, код уже пришёл в Telegram от @wonder_kids_bot.`,`Agar ${phone} raqami bogʻcha roʻyxatida boʻlsa, kod Telegramda @wonder_kids_bot dan keldi.`);wait();document.title=T('Кабинет Wonder Kids','Wonder Kids kabineti')};addEventListener('lang',words);
async function ask(from){if(busy)return;busy=true;const b=$('st1').querySelector('.btn');b.disabled=true;err(from);try{const r=await post({a:'code',phone,lang:window.L});if(r.error)err(from,r.error);else{id=r.id;next=Date.now()+6e4;$('st1').hidden=true;$('st2').hidden=false;$('tgm').classList.add('o');code.value='';paint();words();err('e2');code.focus()}}catch{err(from,'net')}b.disabled=false;busy=false}
async function check(){if(busy||code.value.length<6)return;busy=true;err('e2');try{const r=await post({a:'check',id,code:code.value});if(r.s){joy=1;key=r.s;try{localStorage.setItem(KEY,key)}catch{}await new Promise(r=>setTimeout(r,500));await enter();return}err('e2',r.error);code.value='';paint();const g=document.querySelector('.dig');g.classList.remove('bad');void g.offsetWidth;g.classList.add('bad')}catch{err('e2','net')}finally{busy=false}}
async function enter(){const v=!matchMedia('(prefers-reduced-motion:reduce)').matches;if(v)await cover();try{await start();if(v)await reveal()}catch(e){if(v)await reveal();show(e.code==='auth'?'':'net')}}
const show=c=>{document.documentElement.classList.remove('has');if(!$('st1'))return;$('st1').hidden=false;$('st2').hidden=true;joy=0;err('e1',c);if(c&&key){const b=$('st1').querySelector('.btn');b.textContent=T('Попробовать ещё раз','Qayta urinish')}};
$('ph').addEventListener('input',e=>{phoneInput(e.target);err('e1')});
$('lf').addEventListener('submit',e=>{e.preventDefault();if(!$('st2').hidden)return check();if(key)return enter();phone=PHONE($('ph').value);if(phone.length!==17)return err('e1','phone');ask('e1')});
code.addEventListener('input',()=>{code.value=code.value.replace(/\D/g,'').slice(0,6);err('e2');paint();check()});
$('again').onclick=()=>ask('e2');$('chg').onclick=()=>{$('st1').hidden=false;$('st2').hidden=true;$('tgm').classList.remove('o');$('ph').focus()};
setLang(L);
// Ключ уже есть: сразу открываем кабинет, страница входа не мелькает
if(key||TRY)start().then(arrive,e=>{show(e.code==='auth'?'':'net');arrive()});else arrive();
