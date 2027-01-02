// Видео о садике: окно поверх страницы, ролик на языке сайта, язык ролика можно сменить прямо в окне
(()=>{const a=$('video');if(!a)return;const B=document.currentScript.src.replace(/video\.js.*/,'video/tur-'),d=document.createElement('dialog');d.className='vdlg';d.setAttribute('aria-labelledby','vt');
d.innerHTML='<div class="vh"><p id="vt"></p><div class="vl" role="group"><button type="button" data-vl="ru">Русский</button><button type="button" data-vl="uz">Oʻzbekcha</button></div><button type="button" class="vx"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><video controls playsinline preload="none"></video>';
document.body.append(d);const v=d.querySelector('video');let now='',was=false;
const pick=l=>{d.querySelectorAll('[data-vl]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vl===l));if(now===l)return;now=l;v.src=B+l+'.mp4?v=2';v.poster=B+'poster.webp?v=2';v.lang=l};
const words=()=>{$('vt').textContent=T('Садик Wonder Kids','Wonder Kids bogʻchasi');d.querySelector('.vx').setAttribute('aria-label',T('Закрыть','Yopish'));d.querySelector('.vl').setAttribute('aria-label',T('Язык видео','Video tili'));v.setAttribute('aria-label',T('Видео о садике Wonder Kids','Wonder Kids bogʻchasi haqida video'))};
const open=()=>{words();pick(L);d.showModal();document.documentElement.style.overflow='hidden';was=window.PAUSE;window.PAUSE=true;const p=v.play();p&&p.catch(()=>{})};
d.addEventListener('close',()=>{v.pause();document.documentElement.style.overflow='';window.PAUSE=was;a.focus({preventScroll:true})});
a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||!d.showModal)return;e.preventDefault();open()});
d.addEventListener('click',e=>{const b=e.target.closest('[data-vl]');if(b){pick(b.dataset.vl);v.play().catch(()=>{})}else if(e.target===d||e.target.closest('.vx'))d.close()});
addEventListener('lang',words);
if(location.hash==='#video'&&/[?&]video/.test(location.search))addEventListener('load',()=>{a.scrollIntoView({block:'center'});open()})})();
