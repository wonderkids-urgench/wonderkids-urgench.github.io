// Пробный кабинет: kabinet/?proba=1. Сервера здесь нет: этот файл отвечает экранам бота вместо функций Supabase.
// Семья, суммы и записи выдуманы, даты считаются от сегодняшнего дня. Всё, что добавит гость, живёт в памяти страницы и никуда не уходит
import {SKILL} from '../bot/growdata.js';
const uz=()=>document.documentElement.lang==='uz',T=(r,u)=>uz()?u:r,DAY=864e5;
const TODAY=new Date(Date.now()+18e6).toISOString().slice(0,10),HH=new Date(Date.now()+18e6).getUTCHours();
const add=(s,n)=>new Date(Date.parse(s+'T12:00:00Z')+n*DAY).toISOString().slice(0,10),wd=s=>(new Date(s+'T12:00:00Z').getUTCDay()+6)%7;
const month=(s,n)=>{const d=new Date(s.slice(0,7)+'-01T12:00:00Z');d.setUTCMonth(d.getUTCMonth()+n);return d.toISOString().slice(0,10)};
// Слова на двух языках: поле отдаёт текст того языка, который сейчас включён
const two=(o,w)=>{for(const k in w)Object.defineProperty(o,k,{enumerable:true,get:()=>T(...w[k])});return o};
const START=month(TODAY,-2),art=n=>`book/${n}.webp`,full=n=>new URL('../bot/'+n,import.meta.url).href;
let seq=1000;const nid=()=>++seq,LIM=3,mine={};
class Stop extends Error{}
const need=(ok,ru,u)=>{if(!ok){later(T(ru,u));throw new Stop()}};
const room=k=>{need((mine[k]||0)<LIM,'В пробном кабинете можно добавить не больше трёх. У своих места больше.','Sinov kabinetida uchtagacha qoʻshish mumkin. Oʻz kabinetingizda joy koʻproq.');mine[k]=(mine[k]||0)+1};
// Наше объяснение появляется поверх общего «Не получилось»
function later(s){setTimeout(()=>{const e=document.getElementById('toast');e.textContent='';const p=document.createElement('span');p.textContent=s;e.append(p);e.classList.add('o')},80)}
const pic=f=>f&&f.size?URL.createObjectURL(f):null;

// ---------- ребёнок ----------
const GR=[['Ясли','Yasli'],['Младшая','Kichik'],['Средняя','Oʻrta'],['Старшая','Katta'],['Подготовительная','Tayyorlov']].map(([ru,uz],i)=>({id:i+1,ru,uz}));
const visits=[],open=[];
for(let s=START,i=0;s<=TODAY;s=add(s,1),i++){if(wd(s)>4)continue;open.push(s);const now=s===TODAY;if(now&&HH<9)continue;visits.push(!now&&(i===16||i===17)?{day:s,a:null,b:null,why:'sick'}:{day:s,a:482+(i*7)%23,b:now&&HH<18?null:1012+(i*11)%31,why:null})}
const last=n=>visits.filter(v=>v.a!=null&&v.day<TODAY).at(-n)?.day||START;
const FOOD=[[['Овсяная каша, чай с молоком','Suli boʻtqasi, sutli choy'],['Плов, салат ачичук','Palov, achichuq'],['Яблоко, кефир','Olma, kefir']],[['Омлет, хлеб с маслом','Omlet, sariyogʻli non'],['Мастава, лепёшка','Mastava, non'],['Творожная запеканка','Tvorogli pishiriq']],[['Рисовая каша, какао','Guruchli boʻtqa, kakao'],['Куриный суп с лапшой','Tovuqli ugra oshi'],['Банан, йогурт','Banan, yogurt']],[['Сырники, чай','Sirniki, choy'],['Димлама','Dimlama'],['Груша, печенье','Nok, pechenye']],[['Гречка с молоком','Sutli grechka'],['Манты с тыквой','Qovoqli manti'],['Кисель, булочка','Kisel, bulochka']]];
const menu={};for(let s=START;s<=add(TODAY,7);s=add(s,1))if(wd(s)<5)Object.defineProperty(menu,s,{enumerable:true,get:()=>FOOD[wd(s)].map(m=>T(...m))});
const SV=[[1,'late','lamp',0,['Продлёнка','Kechki guruh'],[['До 20:00','20:00 gacha',50000],['До 22:00','22:00 gacha',80000]]],[2,'wend','sun',1,['Выходной день','Dam olish kuni'],[['Полдня','Yarim kun',70000],['Весь день','Butun kun',120000]]],[3,null,'ring',2,['Плавание','Suzish'],[['Одно занятие','Bitta mashgʻulot',40000]]],[4,null,'ball',3,['Футбол','Futbol'],[['Месяц, два раза в неделю','Bir oy, haftasiga ikki marta',200000]]]]
.map(([id,code,img,kind,[ru,uz],v])=>({id,code,img,kind,ru,uz,active:true,v:v.map(([ru,uz,price],i)=>({id:id*10+i,ru,uz,price}))}));
const order=(id,q,v,day,s)=>({id,sid:q.id,day,price:v.price,s,code:q.code,ru:q.ru,uz:q.uz,img:q.img,kind:q.kind,vru:v.ru,vuz:v.uz});
const K={
child:two({id:1,middle:'',sex:'f',born:add(month(TODAY,-40),12),group_id:2,photo:art('demo'),active:true,group:GR[1],ru:GR[1].ru,uz:GR[1].uz},{last:['Примерова','Namunaviy'],first:['Лола','Lola']}),
contract:two({date:START,monthly:2000000,months:12},{no:['ПРИМЕР','NAMUNA']}),
payments:[[0,2000000],[1,2000000],[2,1000000]].map(([i,sum])=>({id:i+1,month:month(START,i),sum,date:month(START,i)})),
med:[two({id:1,day:last(3),t:'11:20',reason:'check',temp:null},{done:['Всё хорошо, рост 98 см','Hammasi yaxshi, boʻyi 98 sm']})],
orders:[order(1,SV[0],SV[0].v[0],last(4),'paid'),order(2,SV[2],SV[2].v[0],last(7),'paid')],
docs:[two({id:1,k:'med',by:'me',d:START,pdf:false,src:full(art('demo'))},{n:['Пример документа','Hujjat namunasi']})],
album:['den-ring','god-5','uch-show','den-table','dni-way','god-play','kak-s','dni-hug','eda-walk'].map((n,i)=>({id:i+1,d:last(1+i*3),v:false,w:4,h:3,th:art(n),src:art(n)}))};
const C={abs:[],parents:[two({id:1},{name:['Мама Наргиза','Nargiza oyi']})],trusted:[two({id:1,kid:1,rel:'aunt',phone:'+998900000000',once:null,photo:art('demo-aunt')},{name:['Дилором Примерова','Dilorom Namunaviy']})],
picked:[two({day:last(1),kind:'t',rel:'aunt',t:'17:12'},{name:['Дилором Примерова','Dilorom Namunaviy']}),two({day:last(2),kind:'p',rel:null,t:'17:25'},{name:['Мама Наргиза','Nargiza oyi']})],
grow:[[1,'self',1],[4,'talk',0],[8,'art',2],[13,'mind',1],[19,'soul',0],[26,'body',0],[33,'self',0]].map(([n,a,i],q)=>{const s=SKILL[1][a][i];return two({id:q+1,day:last(n),area:a,ru:s[0].replace(/\{([^|}]*)\|([^}]*)\}/g,'$2'),uz:s[1],photo:null,home:false,liked:q>1},{who:['Нигора','Nigora']})})};
const gone=new Map(),drop=(o,k,d)=>{const id=+d.id;if(d.back){const x=gone.get(k+id);if(x)o[k].splice(x[0],0,x[1]);return {}}const i=o[k].findIndex(x=>x.id===id);if(i>=0)gone.set(k+id,[i,o[k].splice(i,1)[0]]);return {}};

// ---------- «Наш двор»: выдуманные семьи, картинки из мелковых мультиков ----------
const ago=h=>Date.now()-h*36e5,ME=1,F={0:{kg:true,name:['Wonder Kids','Wonder Kids'],blog:true,groups:[],fol:true},1:{name:['Семья Лолы','Lola oilasi'],blog:false,groups:[2]},2:{name:['Семья Азизовых','Azizovlar oilasi'],bio:['Двое детей и один кот','Ikki bola va bitta mushuk'],blog:true,groups:[2],fol:true},3:{name:['Мама Дилноза','Dilnoza oyi'],bio:['Готовим вместе с дочкой','Qizim bilan birga pishiramiz'],blog:true,groups:[3]},4:{name:['Папа Тимур','Temur dada'],blog:false,groups:[4]}};
const person=i=>{const f=F[i],s=x=>Array.isArray(x)?T(...x):x||'';return{id:+i,kg:!!f.kg,name:s(f.name),bio:s(f.bio),av:f.av||null,blog:f.blog,role:null,groups:f.groups,fol:!!f.fol}},people=()=>Object.fromEntries(Object.keys(F).map(i=>[i,person(i)]));
const md=n=>({id:nid(),k:'p',w:4,h:3,sec:null,th:art(n),mid:art(n),src:art(n)});
let P=[[5,3,3,['Сегодня дочка сама налила воду в стакан и ни капли не пролила!','Bugun qizim stakanga oʻzi suv quydi, bir tomchi ham toʻkilmadi!'],['uch-home'],[2,4],[[2,['Какая умница!','Qanday aqlli qiz!']]]],[4,0,8,['Утренний круг: здороваемся, поём и рассказываем новости.','Tonggi davra: salomlashamiz, kuylaymiz va yangiliklarni aytamiz.'],['den-ring','den-table'],[2,3,4],[[4,['Спасибо, дома теперь тоже поём.','Rahmat, endi uyda ham kuylaymiz.']],[3,['Очень тепло!','Juda iliq!']]]],[3,2,27,['Вечер без телефонов. Читаем и обнимаемся.','Telefonsiz oqshom. Kitob oʻqiymiz va quchoqlashamiz.'],['dni-eve'],[3],[]],[2,0,50,['Делали маски и солнце для весеннего праздника.','Bahor bayrami uchun niqob va quyosh yasadik.'],['god-play','god-step'],[2,3],[]],[1,2,75,['Идём в садик пешком, по дороге считаем деревья.','Bogʻchaga piyoda boramiz, yoʻlda daraxtlarni sanaymiz.'],['dni-way'],[4],[]]]
.map(([id,f,h,text,m,likes,coms])=>({id,f,t:ago(h),aud:'all',text,med:m.map(md),likes,coms:coms.map(([f,text],i)=>({id:nid(),f,re:null,text,t:ago(h-1-i*.4)})),saved:false,pin:false,nocom:false}));
P.push({id:6,f:0,t:ago(100),aud:'all',text:['Как проходит день в садике: короткий мультик из «Живой книги».','Bogʻchada kun qanday oʻtadi: «Tirik kitob»dan qisqa multfilm.'],med:[two({id:nid(),k:'v',w:4,h:5,sec:36},{th:['book/den-ru.jpg','book/den-uz.jpg'],mid:['book/den-ru.jpg','book/den-uz.jpg'],src:['book/den-ru.mp4','book/den-uz.mp4']})],likes:[2,3],coms:[],saved:false,pin:false,nocom:false});
const muted=new Set(),up=new Map(),say=x=>Array.isArray(x)?T(...x):x,ownP=p=>p.f===ME;
const post=p=>{const c=p.coms.at(-1),L=p.likes,my=ownP(p);return{id:p.id,f:p.f,t:p.t,aud:p.aud,text:say(p.text),nocom:p.nocom,pin:p.pin,hid:'',mine:my,liked:L.includes(ME),top:L.includes(ME)?ME:L[0]??null,more:L.length>1,...(my&&{n:L.length}),saved:p.saved,com:p.coms.length,last:c?{f:c.f,text:say(c.text)}:null,med:p.med.map(m=>({...m}))}};
const list=A=>({posts:A.map(post),people:people(),more:false}),live=()=>P.filter(p=>!p.del).sort((a,b)=>b.t-a.t),P1=i=>{const p=P.find(p=>p.id===+i&&!p.del);if(!p)throw new Stop();return p};

// ---------- ответы ----------
let RD=null;
const only=()=>need(0,'Это работает в настоящем кабинете, у семей садика.','Bu haqiqiy kabinetda, bogʻcha oilalarida ishlaydi.');
const A={
toys:{'':()=>({off:[]})},
bot:{me:()=>({lang:T('ru','uz'),groups:GR,linked:true,phone:'',staff:null,kids:[{id:1,first:K.child.first,last:K.child.last}]}),lang:()=>({}),
parent:()=>({...K,payments:[...K.payments],visits:[...visits],open,menu,services:SV,orders:[...K.orders].sort((a,b)=>b.day<a.day?-1:1),docs:[...K.docs],album:[...K.album],books:[]}),
order:d=>{const q=SV.find(q=>q.v.some(v=>v.id===+d.option)),v=q.v.find(v=>v.id===+d.option);need(!K.orders.some(o=>o.sid===q.id&&o.day===d.day),'На этот день вы уже заказали.','Bu kunga allaqachon buyurtma bergansiz.');room('order');const o=order(nid(),q,v,d.day,'wait');K.orders.push(o);return{id:o.id}},
cancel:d=>{mine.order--;return drop(K,'orders',{id:d.id})},docAdd:d=>{room('doc');K.docs.push({id:nid(),k:d.kind,n:d.name||'',by:'me',d:TODAY,pdf:d.file.type==='application/pdf',src:pic(d.file)});return {}},docDel:d=>drop(K,'docs',d),picDel:d=>drop(K,'album',d)},
care:{home:()=>({abs:[...C.abs],trusted:[...C.trusted],parents:C.parents,picked:C.picked,grow:[...C.grow].sort((a,b)=>a.day===b.day?b.id-a.id:a.day<b.day?1:-1).map(g=>({...g}))}),
absAdd:d=>{const days=[];need(d.d1>=TODAY&&d.d2>=d.d1&&d.d2<=add(TODAY,92),'Проверьте даты.','Sanalarni tekshiring.');for(let s=d.d1;s<=d.d2;s=add(s,1))if(wd(s)<5)days.push(s);need(days.length,'Это выходные дни.','Bu dam olish kunlari.');need(!C.abs.some(a=>a.d1<=d.d2&&a.d2>=d.d1),'Об этих днях вы уже предупредили.','Bu kunlar haqida allaqachon xabar bergansiz.');const id=nid();C.abs.push({id,kid:1,d1:d.d1,d2:d.d2,reason:d.reason,note:d.note||''});for(const day of days)if(!visits.some(v=>v.day===day))visits.push({day,a:null,b:null,why:d.reason,abs:id});return{id,sent:0}},
absDel:d=>{for(let i=visits.length;i--;)if(visits[i].abs===+d.id)visits.splice(i,1);return drop(C,'abs',{id:d.id})},
trSave:d=>{const x={kid:1,name:d.name,rel:d.rel,phone:d.phone||'',once:d.once||null},p=pic(d.file);if(d.id){const o=C.trusted.findIndex(q=>q.id===+d.id);C.trusted[o]={id:+d.id,photo:p||C.trusted[o].photo,...x}}else{room('tr');C.trusted.push({id:nid(),photo:p,...x})}return {}},trDel:d=>drop(C,'trusted',d),
growAdd:d=>{room('grow');const id=nid();C.grow.push({id,day:TODAY,area:d.area,ru:d.ru,uz:d.uz||d.ru,photo:pic(d.file),home:true,liked:false,who:null});return{id,sent:0}},growDel:d=>drop(C,'grow',d),growLike:d=>{const g=C.grow.find(g=>g.id===+d.id);if(g)g.liked=!!d.on;return {}}},
// «Подъезжаю»: воспитателя изображает таймер. Через 8 секунд собирает, через 20 ребёнок одет
ride:{home:()=>{const r=RD&&{...RD,state:Date.now()-RD.t>2e4?'ready':Date.now()-RD.t>8e3?'seen':'go'};return{now:Date.now(),here:true,sibs:[],ride:r||null,parents:C.parents.map(p=>({id:p.id,name:p.name,me:true})),trusted:C.trusted.filter(x=>!x.once||x.once===TODAY)}},
go:d=>{const t=d.kind==='t',p=(t?C.trusted:C.parents).find(x=>x.id===+d.who)||C.parents[0];RD={eta:Date.now()+d.min*6e4,kind:t?'t':'p',who:p.id,name:p.name,rel:t?p.rel:'par',here:false,told:true,t:RD?RD.t:Date.now()};return{sent:1,skip:[]}},here:()=>{if(RD)RD.here=true;return{sent:1}},off:()=>{RD=null;return{sent:1}}},
quiz:{boot:()=>({me:{id:1,name:T('Семья Лолы','Lola oilasi'),mute:true},games:[],week:[],seen:0,all:601}),seen:()=>({seen:[]}),mark:()=>({}),
new:()=>need(0,'С другими семьями играют родители садика. А с компьютером можно прямо сейчас.','Boshqa oilalar bilan bogʻcha ota-onalari oʻynaydi. Kompyuter bilan esa hoziroq oʻynash mumkin.')},
yard:{boot:()=>({now:Date.now(),on:true,store:true,fresh:live().filter(p=>p.t>ago(24)).length,bell:0,rep:0,me:{id:ME,blog:F[1].blog,stop:false,par:true,office:false,dir:false,groups:[2]},people:people()}),
feed:d=>list(live().filter(p=>!d.before&&p.aud!=='me'&&!muted.has(p.f)&&(d.q==='fol'?ownP(p)||F[p.f].fol:d.q==='grp'?F[p.f].groups.includes(2):d.q==='vid'?p.med.some(m=>m.k==='v'):true))),
one:d=>list([P1(d.id)]),fam:d=>list(live().filter(p=>p.f===+d.id)),saved:()=>list(live().filter(p=>p.saved)),
find:d=>{const q=String(d.q||'').toLowerCase();return{...list(live().filter(p=>p.aud!=='me'&&say(p.text).toLowerCase().includes(q))),fams:Object.keys(F).map(Number).filter(i=>i!==ME&&F[i].blog&&person(i).name.toLowerCase().includes(q))}},
coms:d=>({coms:P1(d.id).coms.map(c=>({...c,text:say(c.text)})),people:people()}),who:d=>({who:P1(d.id).likes,people:people()}),bell:()=>({notes:[],people:people()}),
like:d=>{const p=P1(d.id);p.likes=p.likes.filter(f=>f!==ME);if(d.on)p.likes.push(ME);return {}},save:d=>{P1(d.id).saved=!!d.on;return {}},follow:d=>{F[d.id].fol=!!d.on;return {}},mute:d=>{d.all?muted.clear():d.on?muted.add(+d.id):muted.delete(+d.id);return {}},
com:d=>{room('com');const p=P1(d.id),to=p.coms.find(c=>c.id===+d.re),c={id:nid(),f:ME,re:to?to.re||to.id:null,text:d.text,t:Date.now()};let i=p.coms.length;if(to){i=p.coms.findIndex(x=>x.id===c.re)+1;while(p.coms[i]?.re)i++}p.coms.splice(i,0,c);return{id:c.id}},
comDel:d=>{const p=P.find(p=>p.coms.some(c=>c.id===+d.id)||gone.has('com'+d.id)&&gone.get('com'+d.id)[2]===p.id);if(!p)return {};if(d.back){const x=gone.get('com'+d.id);p.coms.splice(x[0],0,x[1])}else{const i=p.coms.findIndex(c=>c.id===+d.id);gone.set('com'+d.id,[i,p.coms.splice(i,1)[0],p.id])}return {}},
report:only,tgv:only,blog:d=>{Object.assign(F[1],{name:d.name,bio:d.bio||'',blog:true,...(d.file&&{av:pic(d.file)})});return{people:people()}},blogDel:d=>{F[1].blog=!!d.back;for(const p of P)if(ownP(p))p.del=!d.back;return {}},
up:d=>{const a=d.album&&K.album.find(a=>a.id===+d.album),s=a?a.src:pic(d.file),v=!a&&d.file.type.startsWith('video/'),c=v?pic(d.cover):s,id=nid();up.set(id,{id,k:v?'v':'p',w:+d.w||4,h:+d.h||3,sec:v?Math.round(+d.sec):null,th:c,mid:c,src:s});return{id}},
add:d=>{room('post');const p={id:nid(),f:ME,t:Date.now(),aud:d.aud,text:d.text,nocom:!!d.nocom,med:d.media.map(i=>up.get(i)),likes:[],coms:[],saved:false,pin:false};P.push(p);return list([p])},edit:d=>{const p=P1(d.id);Object.assign(p,{text:d.text,aud:d.aud,nocom:!!d.nocom});return list([p])},del:d=>{const p=P.find(p=>p.id===+d.id);p.del=!d.back;return {}}}};
async function answer(fn,body){const d=body instanceof FormData?Object.fromEntries(body):JSON.parse(body);try{const f=A[fn]?.[d.a||''];if(!f)only();return{today:TODAY,...f(d)}}catch(e){if(!(e instanceof Stop))console.error(e);return{error:'proba'}}}

export function proba(app,site){
  const raw=window.fetch.bind(window);
  // Экраны пишут WK_API+путь для картинок и WK_API.replace(/bot$/,имя) для запросов. Здесь адреса нет, есть имя функции
  const none=()=>'';window.WK_API={toString:none,replace:(_r,fn)=>({fn,toString:none})};
  window.fetch=async(u,o)=>u?.fn?{ok:true,status:200,json:()=>answer(u.fn,o.body)}:raw(u,o);
  const b=document.createElement('div');b.className='peek proba';b.innerHTML=`<p><b><span lang="ru">Пробный кабинет</span><span lang="uz">Sinov kabineti</span></b><small><span lang="ru">Ребёнок и суммы выдуманы, ваши записи не сохранятся</span><span lang="uz">Bola va summalar oʻylab topilgan, yozganlaringiz saqlanmaydi</span></small></p><a href="${site}?zapis=1"><span lang="ru">Записать ребёнка</span><span lang="uz">Bolani yozdirish</span></a>`;
  app.querySelector('#peek').after(b);app.classList.add('try');
}
