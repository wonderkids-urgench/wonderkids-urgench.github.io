// Образец кабинета в окне на главной. Ребёнок и суммы выдуманы, настоящий кабинет лежит в /kabinet/
const mini=()=>{const M=T('янв фев мар апр май июн июл авг сен окт ноя дек','yan fev mar apr may iyn iyl avg sen okt noy dek').split(' '),logo='<div class="brand"><span><svg><use href="#W"/></svg></span><b>Wonder Kids<small>'+T('Кабинет','Kabinet')+'</small></b></div>';
const tabs=[T('Сегодня','Bugun'),T('Посещения','Davomat'),T('Альбом','Albom'),T('Услуги','Xizmatlar'),T('Документы','Hujjatlar'),T('Наш двор','Bizning hovli'),T('Книга и игрушки','Kitob va oʻyinchoqlar')];
const C=[['c1','<img class="kidp" src="site/img/demo.webp" alt=""><div><h2>'+T('Примерова Лола','Namunayeva Lola')+'</h2><p>'+T('3 года, средняя группа','3 yosh, oʻrta guruh')+'</p><p>'+T('Договор № 014','Shartnoma № 014')+'</p></div>'],
['c2',`<div class="t"><div><small>${T('Оплачено','Toʻlangan')}</small><b>6 500 000</b></div><div><small>${T('Осталось до конца года','Yil oxirigacha qoldi')}</small><b>23 500 000</b></div></div><div class="mo">${M.map((m,i)=>`<i class="${i<2?'p':i===2?'h':''}">${m}</i>`).join('')}</div>`],
['c3',`<h2>${T('Посещения','Davomat')}</h2><div class="big">08:24</div><p>${T('пришла сегодня','bugun keldi')}</p><img src="site/img/clock.webp" alt="">`],
['c4',`<h2>${T('Меню дня','Bugungi menyu')}</h2><ul><li><small>${T('Завтрак','Nonushta')}</small>${T('Омлет, хлеб с маслом','Omlet, sariyogʻli non')}</li><li><small>${T('Обед','Tushlik')}</small>${T('Мастава, лепёшка','Mastava, non')}</li><li><small>${T('Полдник','Poldnik')}</small>${T('Запеканка','Tvorogli pishiriq')}</li></ul><img src="site/img/bowl.webp" alt="">`],
['c5',`<h2>${T('Альбом','Albom')}</h2><div class="ph"><img src="site/img/den-ring.webp" alt=""><img src="site/img/god-5.webp" alt=""><img src="site/img/den-table.webp" alt=""></div>`],
['c6',`<h2>${T('Кто заберёт','Kim olib ketadi')}</h2><p>${T('Сегодня тётя Дилором','Bugun Dilorom xola')}</p><img src="site/img/meet.webp" alt="">`],
['c7',`<h2>${T('Дневник роста','Oʻsish kundaligi')}</h2><p>${T('Новая запись воспитателя','Tarbiyachidan yangi yozuv')}</p><img src="site/img/tree.webp" alt="">`],
['c8',`<h2>${T('Крути-ка!','Aylantir!')}</h2><p>${T('Викторина для семьи','Oila uchun viktorina')}</p><div class="wh"></div>`],
['c9',`<h2>${T('Продлёнка','Kechki guruh')}</h2><p>${T('Оставить до вечера','Kechgacha qoldirish')}</p><img src="site/img/lamp.webp" alt="">`]];
$('mini').innerHTML=`<div class="cb"><div class="sd">${logo}${tabs.map((n,i)=>`<button tabindex="-1" ${i?'':'aria-current="page"'}>${n}</button>`).join('')}</div><div class="mn"><div class="mh"><h1>${T('Доброе утро!','Xayrli tong!')}</h1><span>${T('Среда, 17 марта','Chorshanba, 17-mart')}</span></div><div class="gd">${C.map(([k,h],i)=>`<div class="c ${k}">${h}</div>`).join('')}</div></div></div>`};
const fit=()=>{const w=$('win').clientWidth,m=innerWidth<=760;$('mini').classList.toggle('m',m);$('mini').style.transform=`scale(${w/(m?430:1240)})`};fit();addEventListener('resize',fit);addEventListener('lang',mini);
// Запись открывается поверх главной тем же переходом
let view='home';
async function go(v){if(moving||v===view)return;moving=true;if(!calm)await cover();if(v==='join')openJoin();$('join').hidden=v!=='join';document.documentElement.style.overflow=v==='home'?'':'hidden';window.PAUSE=v!=='home';view=v;if(!calm)await reveal();moving=false}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;e.preventDefault();if(b.dataset.w)window.WANT=b.dataset.w;else window.WANT='';go(b.dataset.view)});
