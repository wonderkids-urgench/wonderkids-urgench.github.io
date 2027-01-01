// Разделы под сценой: игры, вопросы, конструктор формы. Перенесены со старого сайта
{
const $ = s => document.querySelector(s);
const FAQ = [
 ["С какого возраста принимаете?","Necha yoshdan qabul qilasiz?","С 1 года 3 месяцев до 7 лет. Для малышей — ясельная группа со своей площадкой.","1 yosh 3 oylikdan 7 yoshgacha. Kichkintoylar uchun oʻz maydonchasi boʻlgan yasli guruhi bor."],
 ["Сколько стоит?","Narxi qancha?","Стоимость объявим ближе к открытию. Оставьте заявку — сообщим первыми.","Narxni ochilishga yaqin eʼlon qilamiz. Ariza qoldiring — birinchi boʻlib xabar beramiz."],
 ["Какой режим работы?","Ish tartibi qanday?","Понедельник–пятница, 08:30–17:30. Вечерние часы и суббота — по желанию.","Dushanba–juma, 08:30–17:30. Kechki soatlar va shanba — xohishga koʻra."],
 ["Это настоящий Монтессори-сад?","Bu haqiqiy Montessori bogʻchami?","Мы работаем по методу Монтессори вместе с госпрограммой «Илк қадам», обязательной для всех садов Узбекистана.","Biz Montessori usuli boʻyicha, Oʻzbekistondagi barcha bogʻchalar uchun majburiy «Ilk qadam» dasturi bilan birga ishlaymiz."],
 ["Можно прийти посмотреть сад?","Bogʻchani koʻrish mumkinmi?","Да. Оставьте заявку и отметьте «Экскурсия» — позвоним и подберём время. Или звоните: +998 88 434 77 77.","Ha. Ariza qoldiring va «Ekskursiya»ni belgilang. Yoki qoʻngʻiroq qiling: +998 88 434 77 77."]
];

/* games */
const GAMES = [
 {id:"tower",age:["2–5 лет","2–5 yosh"],t:["Розовая башня","Pushti minora"],d:["Собери башню от большого кубика к маленькому","Minorani kattadan kichikka yigʻing"],bg:"#F6DDE1",art:'<svg viewBox="0 0 100 100">'+[34,28,22,16,10].map((s,i,a)=>{let y=96;for(let j=0;j<i;j++)y-=a[j];return `<rect x="${50-s/2}" y="${y-s}" width="${s}" height="${s}" rx="1.5" fill="#E39AA6" stroke="#C76478" stroke-width=".8"/>`}).join('')+'</svg>'},
 {id:"mem",age:["3–6 лет","3–6 yosh"],t:["Цветные таблички","Rangli lavhalar"],d:["Найди пары одинаковых цветов","Bir xil rangli juftlarni toping"],bg:"#E5CBA2",art:'<svg viewBox="0 0 100 100"><rect x="10" y="22" width="36" height="26" rx="5" fill="#284E43"/><rect x="54" y="22" width="36" height="26" rx="5" fill="#E0722A"/><rect x="10" y="54" width="36" height="26" rx="5" fill="#E0722A"/><rect x="54" y="54" width="36" height="26" rx="5" fill="#7B2D3F"/></svg>'},
 {id:"pat",age:["4–7 лет","4–7 yosh"],t:["Продолжи узор","Naqshni davom ettiring"],d:["Логика и внимание","Mantiq va diqqat"],bg:"#DCE8E1",art:'<svg viewBox="0 0 100 100"><circle cx="16" cy="50" r="10" fill="#E0722A"/><rect x="32" y="40" width="20" height="20" rx="3" fill="#284E43"/><circle cx="68" cy="50" r="10" fill="#E0722A"/><rect x="80" y="38" width="16" height="24" rx="4" fill="none" stroke="#284E43" stroke-width="2.5" stroke-dasharray="4 3"/></svg>'},
 {id:"p15",age:["5+ и взрослые","5+ va kattalar"],t:["Пятнашки","Raqamli boshqotirma"],d:["Расставь кубики по порядку","Kubiklarni tartibga keltiring"],bg:"#F3EADA",art:'<svg viewBox="0 0 100 100">'+[1,2,3,4,5,6,7,8].map((n,i)=>`<rect x="${14+(i%3)*25}" y="${14+Math.floor(i/3)*25}" width="22" height="22" rx="4" fill="#DDBE8E"/><text x="${25+(i%3)*25}" y="${31+Math.floor(i/3)*25}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="14" fill="#284E43">${n}</text>`).join('')+'</svg>'},
 {id:"quiz",age:["Для родителей","Ota-onalar uchun"],t:["Монтессори: миф или правда?","Montessori: afsona yoki haqiqat?"],d:["Семь вопросов о методе","Usul haqida yetti savol"],bg:"#284E43",art:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#E5CBA2"/><text x="50" y="64" text-anchor="middle" font-family="Jost" font-weight="500" font-size="40" fill="#284E43">?</text></svg>'}
];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const again = () => `<p style="text-align:center;margin-top:14px"><button class="gbtn" data-again>${T("Ещё раз","Yana bir bor")}</button></p>`;
const win = (ru, uz) => `<div class="gwin">${T(ru, uz)}</div>`;
const mb = () => $("#mb");
let cur = null, tok = 0;
const G = {
 tower(){
  let left = shuffle([1,2,3,4,5,6,7,8,9,10]), placed = [], miss = 0;
  const u = () => Math.min(20, (Math.min(innerWidth, 680) - 80) / 12), ut = () => Math.min(u(), Math.min(innerHeight * .34, 280) / 55);
  const draw = () => { const s = u(), st = ut();
   mb().innerHTML = `<div class="gstat"><span>${T("Нажимай на самый большой кубик","Eng katta kubikni bosing")}</span><span id="miss">${T("Ошибок","Xatolar")}: ${miss}</span></div>
   <div class="tower" style="min-height:${55*st+24}px">${placed.map(n=>`<div class="cube" style="width:${n*st*1.6}px;height:${n*st}px"></div>`).join('')}</div>
   <div class="tray">${left.map(n=>`<button class="slot" data-n="${n}" aria-label="${n}"><span class="cube" style="width:${n*s}px;height:${n*s}px;animation:none"></span></button>`).join('')}</div>
   ${left.length ? "" : win("Башня готова! Молодец!","Minora tayyor! Barakalla!") + again()}`; };
  mb().onclick = e => { if (e.target.closest("[data-again]")) return G.tower();
   const b = e.target.closest(".slot"); if (!b) return; const n = +b.dataset.n;
   if (n === Math.max(...left)) { left = left.filter(x => x !== n); placed.push(n); draw(); }
   else { miss++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); $("#miss").textContent = T("Ошибок","Xatolar") + ": " + miss; } };
  draw();
 },
 mem(){
  const cols = ["#284E43","#E0722A","#7B2D3F","#E2B23A","#5aa9d6","#E39AA6"];
  let cards = shuffle([...cols, ...cols].map(c => ({c}))), open = [], done = 0, moves = 0, lock = false; const my = tok;
  const draw = () => { mb().innerHTML = `<div class="gstat"><span>${T("Ходов","Yurishlar")}: ${moves}</span><span>${T("Пар","Juftlar")}: ${done}/6</span></div>
   <div class="mem">${cards.map((k,i)=>`<button class="card ${k.ok?'ok':open.includes(i)?'up':''}" style="--c:${k.c}" data-i="${i}" aria-label="${T("Карточка","Karta")} ${i+1}"></button>`).join('')}</div>${done===6?win("Все пары найдены!","Barcha juftlar topildi!")+again():''}`; };
  mb().onclick = e => { if (e.target.closest("[data-again]")) return G.mem();
   const b = e.target.closest(".card"); if (!b || lock) return; const i = +b.dataset.i; if (cards[i].ok || open.includes(i)) return;
   open.push(i); b.classList.add("up");
   if (open.length === 2) { moves++; mb().querySelector(".gstat span").textContent = T("Ходов","Yurishlar") + ": " + moves; const [a, c] = open;
    if (cards[a].c === cards[c].c) { cards[a].ok = cards[c].ok = true; done++; open = []; setTimeout(() => my === tok && draw(), 450); }
    else { lock = true; setTimeout(() => { if (my !== tok) return; open = []; lock = false; draw(); }, 900); } } };
  draw();
 },
 pat(){
  const SH = {c:f=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="${f}"/></svg>`,s:f=>`<svg viewBox="0 0 40 40"><rect x="5" y="5" width="30" height="30" rx="5" fill="${f}"/></svg>`,t:f=>`<svg viewBox="0 0 40 40"><path d="M20 4l17 31H3z" fill="${f}" stroke-linejoin="round"/></svg>`};
  const items = ["c#E0722A","s#284E43","t#7B2D3F","c#E2B23A","s#5aa9d6","t#284E43"], rules = [[0,1],[0,0,1],[0,1,2],[0,1,1],[0,1,0,2]];
  let round = 0, score = 0; const R = k => SH[k[0]](k.slice(1)), my = tok;
  const next = () => {
   if (round === 8) { mb().innerHTML = win(`Готово! ${score} из 8`,`Tayyor! 8 tadan ${score}`) + again(); mb().onclick = e => { if (e.target.closest("[data-again]")) G.pat(); }; return; }
   const r = rules[Math.min(rules.length - 1, Math.floor(round / 2) + round % 2)], pick = shuffle([...items]).slice(0, 3);
   const seq = Array.from({length: r.length * 2 + 2}, (_, i) => pick[r[i % r.length]]), ans = seq.pop();
   const opts = shuffle([ans, ...pick.filter(p => p !== ans).slice(0, 2)]);
   mb().innerHTML = `<div class="gstat"><span>${T("Задание","Topshiriq")} ${round+1}/8</span><span>${T("Верно","Toʻgʻri")}: ${score}</span></div>
   <div class="pat">${seq.map(k=>`<i>${R(k)}</i>`).join('')}<i class="q">?</i></div><p style="text-align:center;margin:14px auto 0;color:var(--mut)">${T("Что будет дальше?","Keyingisi qaysi?")}</p>
   <div class="opts">${opts.map(k=>`<button data-k="${k}" aria-label="${T("вариант","variant")}">${R(k)}</button>`).join('')}</div>`;
   mb().onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; const ok = b.dataset.k === ans; if (ok) score++;
    b.style.borderColor = ok ? "#284E43" : "#7B2D3F"; b.style.borderWidth = "3px"; mb().onclick = null; setTimeout(() => { if (my !== tok) return; round++; next(); }, ok ? 450 : 900); };
  };
  next();
 },
 p15(){
  let b = [1,2,3,4,5,6,7,8,0], moves = 0;
  const nb = i => [i-3, i+3, i%3 ? i-1 : -1, i%3 < 2 ? i+1 : -1].filter(x => x >= 0 && x < 9);
  for (let k = 0, last = -1; k < 160; k++) { const z = b.indexOf(0), c = nb(z).filter(x => x !== last), m = c[Math.floor(Math.random() * c.length)]; last = z; [b[z], b[m]] = [b[m], b[z]]; }
  const solved = () => b.join() === "1,2,3,4,5,6,7,8,0";
  const draw = () => { mb().innerHTML = `<div class="gstat"><span>${T("Ходов","Yurishlar")}: ${moves}</span><span>${T("Цель: 1–8 по порядку","Maqsad: 1–8 tartibda")}</span></div>
   <div class="p15">${b.map((n,i)=>n?`<button data-i="${i}">${n}</button>`:`<button class="e" disabled aria-label="${T("пусто","boʻsh")}"></button>`).join('')}</div>
   ${solved() && moves ? win(`Собрано за ${moves} ходов!`,`${moves} yurishda yigʻildi!`) : ""}<p style="text-align:center;margin-top:14px"><button class="gbtn" data-again>${T("Перемешать","Aralashtirish")}</button></p>`; };
  mb().onclick = e => { if (e.target.closest("[data-again]")) return G.p15(); const t = e.target.closest("[data-i]"); if (!t || solved()) return;
   const i = +t.dataset.i, z = b.indexOf(0); if (nb(z).includes(i)) { [b[z], b[i]] = [b[i], b[z]]; moves++; draw(); } };
  draw();
 },
 quiz(){
  const Q = [
   ["В Монтессори ребёнок делает всё, что хочет.","Montessorida bola xohlagan narsasini qiladi.",0,"Миф. Это свобода в рамках: ребёнок выбирает занятие, но правила группы обязательны для всех.","Afsona. Bu chegaradagi erkinlik: bola mashgʻulotni tanlaydi, ammo qoidalar hamma uchun majburiy."],
   ["Материалы устроены так, что ребёнок сам видит свою ошибку.","Materiallar shunday tuzilganki, bola xatosini oʻzi koʻradi.",1,"Правда. Это «контроль ошибки»: лишний цилиндр просто не войдёт в гнездо.","Haqiqat. Bu «xatoni nazorat qilish»: ortiqcha silindr uyasiga kirmaydi."],
   ["Педагог в основном наблюдает и подсказывает следующий шаг.","Pedagog asosan kuzatadi va keyingi qadamni taklif qiladi.",1,"Правда. Воспитатель — проводник, а не лектор у доски.","Haqiqat. Tarbiyachi — yoʻlboshchi, doska oldidagi maʼruzachi emas."],
   ["Монтессори подходит только одарённым детям.","Montessori faqat iqtidorli bolalar uchun.",0,"Миф. Метод создавали для самых обычных детей, каждый идёт в своём темпе.","Afsona. Usul oddiy bolalar uchun yaratilgan, har biri oʻz surʼatida boradi."],
   ["В Монтессори-классе мебель по росту ребёнка.","Montessori sinfida mebel bola boʻyiga mos.",1,"Правда. Ребёнок сам достаёт материалы и убирает их на место.","Haqiqat. Bola materiallarni oʻzi oladi va joyiga qoʻyadi."],
   ["Монтессори — это государственная программа.","Montessori — davlat dasturi.",0,"Миф. Это метод. В Узбекистане обязательна программа «Илк қадам», а Монтессори работает внутри неё.","Afsona. Bu usul. Oʻzbekistonda «Ilk qadam» majburiy, Montessori uning ichida ishlaydi."],
   ["Есть научные данные о пользе метода.","Usul foydasi haqida ilmiy maʼlumotlar bor.",1,"Правда. Обзор 32 исследований (Randolph и др., 2023) показал плюс к учёбе и самоконтролю.","Haqiqat. 32 ta tadqiqot sharhi (Randolph va boshq., 2023) oʻqish va oʻzini nazorat qilishda ijobiy natija koʻrsatdi."]
  ];
  let i = 0, s = 0;
  const draw = ans => {
   if (i === Q.length) { mb().innerHTML = win(`Ваш результат: ${s} из ${Q.length}`,`Natijangiz: ${Q.length} tadan ${s}`) + `<p style="text-align:center;margin-top:16px"><a class="btn" href="#" data-view="join" data-w="kid" data-close><span>${T("Записаться на экскурсию","Ekskursiyaga yozilish")}</span><span class="ar"><svg width="18" height="18"><use href="#arr"/></svg></span></a></p>`; return; }
   const q = Q[i];
   mb().innerHTML = `<div class="gstat"><span>${T("Вопрос","Savol")} ${i+1}/${Q.length}</span><span>${T("Верно","Toʻgʻri")}: ${s}</span></div><p class="qq">${T(q[0],q[1])}</p>
   <div class="ab"><button data-a="1" ${ans!=null?"disabled":""}>${T("Правда","Haqiqat")}</button><button data-a="0" ${ans!=null?"disabled":""}>${T("Миф","Afsona")}</button></div>
   ${ans!=null?`<div class="exp"><b>${ans===q[2]?T("Верно! ","Toʻgʻri! "):T("Не совсем. ","Unchalik emas. ")}</b>${T(q[3],q[4])}</div><p style="margin-top:14px"><button class="gbtn" data-next>${T("Дальше","Keyingi")}</button></p>`:""}`;
  };
  mb().onclick = e => { if (e.target.closest("[data-close]")) return close(); if (e.target.closest("[data-next]")) { i++; return draw(); }
   const b = e.target.closest("[data-a]"); if (!b) return; const a = +b.dataset.a; if (a === Q[i][2]) s++; draw(a); };
  draw();
 }
};
const modal = $("#modal"); let lastFocus = null;
const open = id => { const g = GAMES.find(x => x.id === id); cur = id; tok++; lastFocus = document.activeElement; $("#mt").textContent = T(g.t[0], g.t[1]); modal.classList.add("on"); document.documentElement.style.overflow = "hidden"; G[id](); $("#mx").focus(); };
const close = () => { tok++; modal.classList.remove("on"); document.documentElement.style.overflow = ""; mb().onclick = null; cur = null; lastFocus && lastFocus.focus(); };
$("#mx").onclick = close; modal.addEventListener("click", e => { if (e.target === modal) close(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && cur) close(); });
$("#gg").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b) open(b.dataset.g); });


const render = () => {
 $("#faqs").innerHTML = FAQ.map((f,i) => `<details ${i?"":"open"}><summary>${T(f[0],f[1])}<i></i></summary><p>${T(f[2],f[3])}</p></details>`).join("");
 $("#gg").innerHTML = GAMES.map(g => `<button class="gcard" data-g="${g.id}"><div class="art" style="background:${g.bg}">${g.art}</div><div class="tx"><div><span class="age">${T(g.age[0],g.age[1])}</span><h3>${T(g.t[0],g.t[1])}</h3><p>${T(g.d[0],g.d[1])}</p></div><span class="go"><svg width="18" height="18" style="color:#fff"><use href="#arr"/></svg></span></div></button>`).join("");
 document.querySelectorAll('a[href^="vakansiya/"]').forEach(a => a.href = "vakansiya/?l=" + window.L);
 if (cur) open(cur);
};
addEventListener("lang", render);
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll("#more .rv").forEach(el => io.observe(el));

/* Конструктор формы: 3D-модель, цвет группы красится шейдером по маске, головные уборы собраны в коде */
window.initForma = async function (root, base) {
 const T = THREE, stage = root.querySelector(".fstage"), cv = root.querySelector("canvas");
 const rnd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "low-power" });
 rnd.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); rnd.outputEncoding = T.sRGBEncoding;
 const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 20);
 scene.add(new T.HemisphereLight(0xffffff, 0xe9dcc5, 1.02));
 const sun = new T.DirectionalLight(0xfff1dc, .34); sun.position.set(1.2, 2.4, 2.2); scene.add(sun);
 const lin = hex => new T.Color(hex).convertSRGBToLinear();
 const uni = { uMask: { value: null }, uCol: { value: lin("#7B1E2E") }, uRef: { value: .036 } };
 const A = n => base + n;
 const tl = new T.TextureLoader(), tex = u => new Promise((ok, no) => tl.load(u, ok, undefined, no));
 const [gltf, map, mask] = await Promise.all([
  new Promise((ok, no) => new T.GLTFLoader().load(A("girl.glb"), ok, undefined, no)), tex(A("base.jpg")), tex(A("mask.jpg"))]);
 map.flipY = mask.flipY = false; map.encoding = T.sRGBEncoding; map.anisotropy = 4; uni.uMask.value = mask;
 const mat = new T.MeshStandardMaterial({ map, roughness: .86, metalness: 0 });
 mat.onBeforeCompile = sh => {
  Object.assign(sh.uniforms, uni);
  sh.fragmentShader = "uniform sampler2D uMask;uniform vec3 uCol;uniform float uRef;\n" + sh.fragmentShader.replace("#include <map_fragment>",
   "#include <map_fragment>\n float mk=texture2D(uMask,vUv).r; float lm=dot(diffuseColor.rgb,vec3(.299,.587,.114)); diffuseColor.rgb=mix(diffuseColor.rgb,uCol*clamp(lm/uRef,.3,1.18),smoothstep(.25,.75,mk));");
 };
 const girl = new T.Group(); scene.add(girl);
 gltf.scene.traverse(o => { if (o.isMesh) o.material = mat; }); girl.add(gltf.scene);
 const hatMat = new T.MeshStandardMaterial({ color: 0x7B1E2E, roughness: .9, side: T.DoubleSide });
 const decal = (draw, w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
  const m = new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }); m.userData.redraw = col => { const x = c.getContext("2d"); x.clearRect(0, 0, w, h); draw(x, col, w, h); t.needsUpdate = true; }; return m; };
 /* логотип на груди: полоска той же поверхности с чётким рисунком поверх */
 gltf.scene.updateMatrixWorld(true);
 const drawW = (x, col, bx, by, bs) => { const im = root._wImg; if (!(im && im.complete && im.naturalWidth)) return; const c = drawW.c || (drawW.c = document.createElement("canvas")); c.width = c.height = 256; const y = c.getContext("2d"); y.clearRect(0, 0, 256, 256); y.drawImage(im, 0, 0, 256, 256); y.globalCompositeOperation = "source-in"; y.fillStyle = col; y.fillRect(0, 0, 256, 256); y.globalCompositeOperation = "source-over"; x.drawImage(c, bx, by, bs, bs); };
 const chestDec = decal((x, col, w, h) => { drawW(x, col, w * .26, h * .02, w * .48); x.fillStyle = col; x.textAlign = "center"; x.font = "600 " + w * .15 + "px Jost,Arial,sans-serif"; x.fillText("Wonder Kids", w / 2, h * .7); x.font = "500 " + w * .098 + "px Jost,Arial,sans-serif"; x.fillText("Kindergarten", w / 2, h * .83); }, 512, 512);
 gltf.scene.traverse(o => { if (!o.isMesh) return; const g = o.geometry, p = g.attributes.position, ix = g.index, k = p.normalized ? 1 / 32767 : 1;
  const n = new T.Vector3(.501, .113, .858).normalize(), rt = new T.Vector3(0, 1, 0).cross(n).normalize(), up = n.clone().cross(rt), c = new T.Vector3(.064, .762, .076), W = .088;
  const v = new T.Vector3(), d = new T.Vector3(), pts = [], A = [...Array(6)].map(() => new Array(7).fill(0));
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).multiplyScalar(k).applyMatrix4(o.matrixWorld); d.copy(v).sub(c); const a = d.dot(rt) / W, b = d.dot(up) / W, z = d.dot(n); if (Math.abs(a) > .6 || Math.abs(b) > .6 || Math.abs(z) > .04) continue; const f = [1, a, b, a * a, a * b, b * b]; pts.push([f, z]); for (let r = 0; r < 6; r++) { for (let q = 0; q < 6; q++) A[r][q] += f[r] * f[q]; A[r][6] += f[r] * z; } }
  if (pts.length < 12) return;
  for (let i = 0; i < 6; i++) { let m = i; for (let r = i + 1; r < 6; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r; [A[i], A[m]] = [A[m], A[i]]; for (let r = 0; r < 6; r++) if (r !== i) { const t = A[r][i] / A[i][i]; for (let q = i; q < 7; q++) A[r][q] -= t * A[i][q]; } }
  const cf = A.map((r, i) => r[6] / r[i]), fz = (a, b) => cf[0] + cf[1] * a + cf[2] * b + cf[3] * a * a + cf[4] * a * b + cf[5] * b * b;
  let lift = 0; pts.forEach(([f, z]) => { lift = Math.max(lift, z - f.reduce((s, x, i) => s + x * cf[i], 0)); }); lift = Math.min(lift, .006) + .0012;
  const N = 14, ps = [], uv = [], idx = [];
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const a = i / N - .5, b = j / N - .5, z = fz(a, b) + lift; v.copy(c).addScaledVector(rt, a * W).addScaledVector(up, b * W).addScaledVector(n, z); ps.push(v.x, v.y, v.z); uv.push(i / N, j / N); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = j * (N + 1) + i; idx.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1); }
  const dg = new T.BufferGeometry(); dg.setIndex(idx); dg.setAttribute("position", new T.Float32BufferAttribute(ps, 3)); dg.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); girl.add(new T.Mesh(dg, chestDec)); });
 /* головные уборы */
 const HY = 1.072, R = .129;
 // панама
 const pan = new T.Group();
 const prof = [[0, .098], [.06, .098], [.094, .093], [.108, .08], [.117, .05], [R, 0], [.15, -.014], [.178, -.034], [.198, -.058]].map(p => new T.Vector2(p[0], p[1]));
 pan.add(new T.Mesh(new T.LatheGeometry(new T.SplineCurve(prof).getPoints(40), 56), hatMat));
 const stitch = new T.MeshStandardMaterial({ color: 0, transparent: true, opacity: .1 });
 [.155, .175, .193].forEach((r, i) => { const y = [-.018, -.032, -.052][i]; const m = new T.Mesh(new T.TorusGeometry(r, .0011, 6, 64), stitch); m.rotation.x = Math.PI / 2; m.position.y = y + .002; pan.add(m); });
 const panDec = decal((x, col, w, h) => { x.fillStyle = col; x.textAlign = "center"; x.font = "600 76px Jost,Arial,sans-serif"; x.fillText("Wonder Kids", w / 2, 74); x.font = "500 44px Jost,Arial,sans-serif"; x.fillText("Kindergarten", w / 2, 124); }, 512, 140);
 const pd = new T.Mesh(new T.CylinderGeometry(.1125, .1275, .052, 24, 1, true, -0.7, 1.4), panDec); pd.position.y = .034; pan.add(pd);
 pan.position.y = HY; pan.rotation.x = -.05; girl.add(pan);
 // кепка
 const cap = new T.Group();
 const dome = new T.Mesh(new T.SphereGeometry(R, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), hatMat); dome.scale.y = .8; cap.add(dome);
 const btn = new T.Mesh(new T.SphereGeometry(.011, 12, 8), hatMat); btn.position.y = R * .8; btn.scale.y = .5; cap.add(btn);
 const vs = new T.Shape(); vs.absarc(0, 0, R * .985, Math.PI * .2, Math.PI * .8, false); vs.quadraticCurveTo(-.118, .2, 0, .212); vs.quadraticCurveTo(.118, .2, R * .985 * Math.cos(Math.PI * .2), R * .985 * Math.sin(Math.PI * .2));
 const vg = new T.ExtrudeGeometry(vs, { depth: .005, bevelEnabled: true, bevelSize: .002, bevelThickness: .002, bevelSegments: 2, curveSegments: 24 });
 const pos = vg.attributes.position; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i); pos.setZ(i, pos.getZ(i) + x * x * 1.6); } vg.computeVertexNormals();
 const visor = new T.Mesh(vg, hatMat); visor.rotation.x = Math.PI / 2 + .16; visor.position.y = .012; cap.add(visor);
 const capDec = decal((x, col, w, h) => { drawW(x, col, 0, 0, w); }, 256, 256);
 const cd = new T.Mesh(new T.SphereGeometry(R * 1.004, 24, 12, Math.PI / 2 - .3, .6, Math.PI / 2 - .62, .52), capDec); cd.scale.y = .8; cap.add(cd);
 cap.position.y = HY + .004; cap.rotation.x = -.1; girl.add(cap);
 const wSvg = document.querySelector("symbol#W"); root._wImg = new Image();
 if (wSvg) { root._wImg.onload = () => { capDec.userData.redraw(state.ink); chestDec.userData.redraw(state.ink); draw(); }; root._wImg.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + wSvg.getAttribute("viewBox") + '" width="256" height="256">' + wSvg.innerHTML + "</svg>"); }
 /* состояние */
 const state = { col: "#7B1E2E", ink: "#fff", hat: "none", rot: -1.5, target: -.35, vel: 0 };
 let need = true; const draw = () => { need = true; };
 const fit = () => { const w = stage.clientWidth, h = stage.clientHeight; rnd.setSize(w, h, false); cam.aspect = w / h; const d = 1.36 / (2 * Math.tan(cam.fov * Math.PI / 360)) / Math.min(1, cam.aspect / .5); cam.position.set(0, .67, d); cam.lookAt(0, .62, 0); cam.updateProjectionMatrix(); draw(); };
 new ResizeObserver(fit).observe(stage); fit();
 const api = {
  color(hex, ink) { state.col = hex; state.ink = ink || "#fff"; uni.uCol.value.copy(lin(hex)); hatMat.color.copy(lin(hex)); panDec.userData.redraw(state.ink); capDec.userData.redraw(state.ink); chestDec.userData.redraw(state.ink); draw(); },
  hat(k) { state.hat = k; pan.visible = k === "panama"; cap.visible = k === "cap"; draw(); },
  spin(a) { state.target += a; draw(); }
 };
 api.hat("none"); api.color(state.col, "#fff");
 if (document.fonts && document.fonts.load) document.fonts.load("600 58px Jost").then(() => { panDec.userData.redraw(state.ink); chestDec.userData.redraw(state.ink); draw(); }).catch(() => {});
 /* вращение пальцем или мышью, только по горизонтали, страница при этом листается как обычно */
 let drag = null;
 cv.addEventListener("pointerdown", e => { drag = { x: e.clientX, r: state.target }; cv.setPointerCapture(e.pointerId); root.classList.add("touched"); });
 cv.addEventListener("pointermove", e => { if (drag) { state.target = drag.r + (e.clientX - drag.x) * .011; draw(); } });
 ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => { drag = null; }));
 let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) draw(); }).observe(stage);
 const loop = () => { requestAnimationFrame(loop); if (!vis) return; const d = state.target - state.rot; if (Math.abs(d) > .0005) { state.rot += d * .14; need = true; } if (!need) return; need = false; girl.rotation.y = state.rot; rnd.render(scene, cam); };
 loop(); root.classList.add("ready"); root._forma = api; return api;
};


const loadJs = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const canGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl") || c.getContext("experimental-webgl")); } catch (e) { return false; } };
/* форма: модель подгружается, когда блок близко к экрану */
{ const fr = $("#forma"); if (fr) {
  const pick = (box, b) => box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
  const cur = { col: "#7B1E2E", ink: "#fff", hat: "none" };
  const fsel = fr.querySelector(".fsel"), gbox = fr.querySelector(".groups"), syncSel = () => { const b = gbox.querySelector("[aria-pressed=true] > span"); if (b) { const s = b.children; const x = s[0].textContent + ", " + s[1].textContent; if (fsel.textContent !== x) fsel.textContent = x; } };
  new MutationObserver(syncSel).observe(gbox, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-pressed"] }); syncSel();
  fr.querySelector(".groups").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pick(b.parentElement, b); cur.col = b.dataset.col; cur.ink = b.dataset.ink; fr._forma && fr._forma.color(cur.col, cur.ink); });
  const hb = fr.querySelector(".hats"); hb && hb.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; pick(b.parentElement, b); cur.hat = b.dataset.hat; fr._forma && fr._forma.hat(cur.hat); });
  const boot = async () => { try { if (!canGL()) return; if (document.readyState === "loading") await new Promise(r => addEventListener("DOMContentLoaded", r));
    if (!window.THREE) await (window._three3 || (window._three3 = loadJs("site/forma/three134.js")));
    await loadJs("site/forma/gltf.js");
    const api = await initForma(fr, "site/forma/"); api.color(cur.col, cur.ink); api.hat(cur.hat); } catch (e) {} };
  const fo = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { fo.disconnect(); boot(); } }, { rootMargin: "700px 0px" }); fo.observe(fr);
} }

}
