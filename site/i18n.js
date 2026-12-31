// Два языка. Русский текст лежит в разметке, узбекский рядом, в data-uz. Выбор хранится там же, где у анкеты вакансий
let L='ru';try{const u=new URLSearchParams(location.search).get('l');L=(u||localStorage.getItem('wk-lang'))==='uz'?'uz':'ru'}catch{}
const $=i=>document.getElementById(i),T=(ru,uz)=>L==='uz'?uz:ru,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NODES=[...document.querySelectorAll('[data-uz]')].map(e=>[e,e.innerHTML,e.dataset.uz]);
function setLang(l){L=l;window.L=l;document.documentElement.lang=l;for(const[e,ru,uz]of NODES)e.innerHTML=l==='uz'?uz:ru;document.querySelectorAll('[data-lang]').forEach(b=>{b.textContent=l==='uz'?'RU':'UZ';b.setAttribute('aria-label',l==='uz'?'Русский язык':'Oʻzbek tili')});try{localStorage.setItem('wk-lang',l)}catch{}dispatchEvent(new Event('lang'))}
document.addEventListener('click',e=>{if(e.target.closest('[data-lang]')){try{localStorage.setItem('wk-lang-mine','1')}catch{}setLang(L==='uz'?'ru':'uz')}});
// Номер: что бы ни набрали и ни вставили, остаётся +998 и девять цифр. Правку в середине не трогаем
const PHONE=v=>{let d=v.replace('+998','').replace(/\D/g,'');if(d.length>9&&d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);return'+998 '+[d.slice(0,2),d.slice(2,5),d.slice(5,7),d.slice(7,9)].filter(Boolean).join(' ')};
function phoneInput(t){if(t.selectionStart===t.value.length||!t.value.startsWith('+998')){t.value=PHONE(t.value);t.setSelectionRange(t.value.length,t.value.length)}return t.value}
document.addEventListener('focusin',e=>{const t=e.target;if(t.type==='tel')setTimeout(()=>{if(t.value.trim()==='+998')t.setSelectionRange(t.value.length,t.value.length)})});
