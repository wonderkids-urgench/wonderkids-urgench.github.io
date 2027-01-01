// Переход между страницами: шесть деревянных брусков со словом WONDER. На новой странице бруски уже закрыты и уезжают вверх
const WIPE=document.getElementById('wipe'),IO='cubic-bezier(.77,0,.175,1)';let moving=false;
{const c=['#E8CC9C','#F2BC45','#E39AA6','#E98538','#D5E2D6','#E8CC9C'],k=['#284E43','#8A2E44','#6d2235','#2b1505','#284E43','#8A2E44'];WIPE.innerHTML=[...'WONDER'].map((x,i)=>`<i style="background:${c[i]};color:${k[i]}">${x}</i>`).join('')}
const bars=(a,b)=>Promise.all([...WIPE.children].map((x,i)=>x.animate([{transform:a},{transform:b}],{duration:560,delay:i*45,easing:IO,fill:'both'}).finished));
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
async function cover(){WIPE.style.visibility='visible';setTimeout(()=>window.RUN&&RUN(1300),240);await bars('translateY(101%)','translateY(0)')}
async function reveal(){await bars('translateY(0)','translateY(-101%)');WIPE.style.visibility='hidden'}
// Уйти на другую страницу сайта
async function leave(url){if(moving)return;moving=true;if(!still()){try{sessionStorage.setItem('wk-wipe','1')}catch{}await cover()}location.href=url}
function arrive(){const on=document.documentElement.classList.contains('cov');document.documentElement.classList.remove('cov');if(on&&!still()){WIPE.style.visibility='visible';reveal()}}
addEventListener('pageshow',e=>{if(e.persisted){moving=false;try{sessionStorage.removeItem('wk-wipe')}catch{}WIPE.style.visibility='hidden'}});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-leave]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();leave(a.href)});
