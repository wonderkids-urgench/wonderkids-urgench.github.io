// «Войти как родитель»: руководитель видит кабинет глазами родителя. Настоящих детей отдаёт функция Supabase peek, пример с выдуманной Лолой собирается здесь
import {tg,ME,TODAY,_,L,setMe,api,esc,dow,addD,addM} from './lib.js?v=e73966db';
import {SKILL} from './growdata.js?v=e73966db';
const T=(ru,uz)=>L==='ru'?ru:uz;
async function real(kid){let r;try{r=await(await fetch(window.WK_API.replace(/bot$/,'peek'),{method:'POST',body:JSON.stringify({init:tg?.initData||'',kid})})).json()}catch{throw{code:'net'}}if(r.error)throw{code:r.error};setMe({...ME,today:r.today});return r}
// Меню, услуги и путеводитель настоящие, остальное выдумано и всегда отсчитывается от сегодняшнего дня
async function demo(){const mon=addD(TODAY,-dow(TODAY)),[sv,bk,...mn]=await Promise.all([api('svcs'),api('books'),api('menu',{from:mon}),api('menu',{from:addD(mon,-7)})]);
const start=addM(TODAY,-2),born=addD(addM(TODAY,-34),12),g=ME.groups[1]||ME.groups[0],services=sv.services.filter(s=>s.active&&s.v.length),visits=[],open=[],hh=new Date(Date.now()+18e6).getUTCHours();let sick=0;
for(let s=start,i=0;s<=TODAY;s=addD(s,1),i++){if(dow(s)>4)continue;open.push(s);const now=s===TODAY;if(now&&hh<9)continue;if(!now&&(i===16||i===17)){visits.push({day:s,a:null,b:null,why:'sick'});continue}visits.push({day:s,a:482+(i*7)%23,b:now&&hh<18?null:1012+(i*11)%31,why:null})}
const last=n=>visits.filter(v=>v.a!=null&&v.day<TODAY).at(-n)?.day||TODAY,ML=[[T('Овсяная каша, чай с молоком','Suli boʻtqasi, sutli choy'),T('Плов, салат ачичук','Palov, achichuq'),T('Яблоко, кефир','Olma, kefir')],[T('Омлет, хлеб с маслом','Omlet, sariyogʻli non'),T('Мастава, лепёшка','Mastava, non'),T('Творожная запеканка','Tvorogli pishiriq')]],menu=Object.assign({},...mn.map(m=>m.menu));
if(!Object.keys(menu).length)for(const s of open.slice(-12))menu[s]=ML[+s.slice(8)%2];
const orders=services.slice(0,2).map((q,i)=>{const v=q.v[0],day=q.kind===3?addM(TODAY,0):q.kind===1?addD(mon,-2):last(4+i*3);return{id:i+1,sid:q.id,day,price:v.price,s:'paid',code:q.code,ru:q.ru,uz:q.uz,img:q.img,kind:q.kind,vru:v.ru,vuz:v.uz}});
return{demo:1,child:{id:0,last:T('Примерова','Namunaviy'),first:T('Лола','Lola'),middle:'',sex:'f',born,group_id:g.id,photo:'book/demo.webp',group:{ru:g.ru,uz:g.uz}},contract:{no:T('ПРИМЕР','NAMUNA'),date:start,monthly:2500000,months:12},
payments:[[0,2500000],[1,2500000],[2,1500000]].map(([i,sum])=>({id:i+1,month:addM(start,i),sum,date:addM(start,i)})),visits,open,med:[{id:1,day:last(3),t:'11:20',reason:'check',temp:null,done:T('Всё хорошо, рост 94 см','Hammasi yaxshi, boʻyi 94 sm')}],menu,services,orders,
docs:[{id:1,k:'birth',n:T('Пример документа','Hujjat namunasi'),by:'me',d:start,pdf:false,src:'book/demo.webp'}],books:bk.books.filter(b=>b.id==='family'),
care:{abs:[],parents:[{id:1,name:T('Мама Наргиза','Nargiza oyi')}],trusted:[{id:1,kid:0,name:T('Дилором Примерова','Dilorom Namunaviy'),rel:'aunt',phone:'+998900000000',once:null,photo:'book/demo-aunt.webp'}],
picked:[{day:last(1),kind:'t',name:T('Дилором Примерова','Dilorom Namunaviy'),rel:'aunt',t:'17:12'},{day:last(2),kind:'p',name:T('Мама Наргиза','Nargiza oyi'),rel:null,t:'17:25'}],
grow:[[1,'self',1],[4,'talk',0],[8,'art',2],[13,'mind',1],[19,'soul',0],[26,'body',0],[33,'self',0]].map(([n,a,i],q)=>({id:q+1,day:last(n),area:a,ru:SKILL[1][a][i][0],uz:SKILL[1][a][i][1],photo:null,home:false,liked:q>1,who:T('Нигора','Nigora')})).map(g=>({...g,ru:g.ru.replace(/\{([^|}]*)\|([^}]*)\}/g,'$2')}))},
album:['den-ring','god-5','den-table','dni-way','dni-hug'].map((n,i)=>({id:i+1,d:last(1+i*4),v:false,w:4,h:3,th:`book/${n}.webp`,src:`book/${n}.webp`}))}}
export const load=k=>k==='demo'?demo():real(+k);
export const bar=c=>`<p><small>${c.demo?_('Вы смотрите как родитель. Ребёнок выдуман','Siz ota-ona koʻzi bilan koʻryapsiz. Bola oʻylab topilgan'):_('Вы смотрите как родитель','Siz ota-ona koʻzi bilan koʻryapsiz')}</small><b>${esc(c.child.last+' '+c.child.first)}</b></p><button data-a="unpeek">${_('Выйти','Chiqish')}</button>`;
