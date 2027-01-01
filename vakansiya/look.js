// Вонди рядом с анкетой: реплика меняется вместе с шагом. Сама анкета живёт в app.js и про это не знает
import {vondi} from '../site/vondi.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,uz=()=>document.documentElement.lang==='uz';
const S=[['Привет! Я Вонди. Ищем новых друзей в команду','Salom! Men Vondiman. Jamoamizga yangi doʻstlar kerak'],['Начнём знакомство','Tanishuvni boshlaymiz'],['Чему вы учились?','Nimalarni oʻrgangansiz?'],['Двигайте ползунок','Tugmachani suring'],['Осталось немного','Oz qoldi'],['Последний шаг','Oxirgi qadam'],['Ура, всё готово!','Ura, hammasi tayyor!']];
let hop=-9e9,at=-1;const V=vondi($('vd'));
V.tick=v=>{const h=(performance.now()-hop)/600,a=h<1&&!calm?Math.sin(h*Math.PI):0;v.air=a;v.wave=at===0?1:0;v.cheer=at===6||a>.1?1:0;v.look=at>0&&at<6?1:0;v.el.style.transform=`translateY(${-a*22}%)`};
const see=()=>{const m=$('m'),on=m.querySelector('.cubes .on'),n=m.querySelector('.fin')?6:on?+on.textContent:0;$('vsay').textContent=S[n][uz()?1:0];if(n!==at){if(at>=0)hop=performance.now();at=n}};
new MutationObserver(see).observe($('m'),{childList:true});new MutationObserver(see).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});see();
const R=vondi($('vr'),{on:false,walk:1.3,look:1});
window.RUN=ms=>{const vh=innerHeight,vw=innerWidth,h=Math.min(vh*.42,vw*.7),s=h/281;R.on=true;R.el.style.visibility='visible';R.el.animate([{transform:`translate(${-h}px,${vh-h*1.02}px) scale(${s})`},{transform:`translate(${vw+h*.3}px,${vh-h*1.02}px) scale(${s})`}],{duration:ms,easing:'linear'}).finished.then(()=>{R.on=false;R.el.style.visibility='hidden'})};
arrive();
