/* ---------- Contenu ---------- */
const fmt = n => n.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 1 });
const count = n => `<span data-count="${n}">${fmt(n)}</span>`;
const head = (lead, title) => `<p class="lead in">${lead}</p><h1 class="in" style="--d:1">${title}</h1>`;
const stage = shape => `<div class="stage" data-shape="${shape}"></div>`;
const names = (a, b) => `<div class="names"><div class="t"><strong>${count(a)}</strong><small>Tom</small></div><div class="a"><strong>${count(b)}</strong><small>Auriane</small></div></div>`;
const bar = (a, b) => `<div class="bar"><span style="flex:${a}"></span><span style="flex:${b}"></span></div>`;

function july() { // Le 1er juillet 2026 tombe un mercredi
  const days = ['L','M','M','J','V','S','D'].map(d => `<em>${d}</em>`).join('');
  const cells = Array.from({ length: 31 }, (_, i) => `<span class="${i === 14 ? 'hit' : ''}" style="--i:${i}">${i + 1}</span>`).join('');
  return `<div class="calendar card in" style="--d:3" aria-label="Juillet 2026, le 15 est mis en avant">${days}<i></i><i></i>${cells}</div>`;
}

const slides = [
  { colors: ['#2a0a2e', '#7a1650', '#ff5d8f'], html: () => `
    <div class="center">${head('Une année à deux', 'Notre histoire,\nen messages.')}</div>
    ${stage('heart')}
    <div class="center in" style="--d:4"><p class="couple">Tom ♥ Auriane</p><p class="text">Un petit voyage au cœur de notre année 2026.</p></div>
    <button class="cta in" style="--d:6" data-next>Commencer</button>` },

  { colors: ['#16093f', '#4a1fb0', '#b56bff'], html: () => `
    ${head('Ça en fait, des mots…', 'Et chacun raconte\nun bout de nous.')}
    ${stage('bubble')}
    <div class="in" style="--d:2"><div class="giant">${count(21924)}</div><p class="unit">messages échangés</p>
    <p class="text">Chaque point de lumière vaut 20 messages.</p></div>
    <div class="trio in" style="--d:4"><div class="card"><b>${count(263)}</b><small>jours analysés</small></div><div class="card"><b>${count(256)}</b><small>jours à se parler</small></div><div class="card"><b>${count(83.4)}</b><small>messages par jour</small></div></div>` },

  { colors: ['#04212b', '#0b5563', '#19c3a6'], html: () => `
    ${head('À deux, c’est mieux', 'On se répondait…')}
    ${stage('duo')}
    <div class="in" style="--d:3">${names(10915, 11009)}${bar(10915, 11009)}
    <p class="text">Presque autant de messages des deux côtés. Comme quoi, on est deux à être bavards.</p></div>` },

  { colors: ['#050a24', '#17276b', '#5a6cff'], html: () => `
    ${head('Nos petites habitudes', 'Notre rendez-vous\npréféré ?')}
    <p class="text in" style="--d:2">Quand le monde ralentit et que nos téléphones s’allument.</p>
    ${stage('moon')}
    <div class="grid">${[
      ['23 h', 3866, 'Heure la plus active'], ['00 h', 2288, 'Juste après minuit'],
      ['Dimanche', 3974, 'Jour le plus actif'], ['Juillet', 5357, 'Mois le plus actif']
    ].map((x, i) => `<div class="habit card in" style="--d:${i + 3}"><strong>${x[0]}</strong><b>${count(x[1])} messages</b><small>${x[2]}</small></div>`).join('')}</div>` },

  { colors: ['#4a0d12', '#b8321f', '#ffb347'], html: () => `
    ${head('La journée mémorable', '15 juillet 2026')}
    ${july()}
    ${stage('burst')}
    <div class="in" style="--d:6"><div class="giant">${count(683)}</div><p class="unit">messages en une seule journée</p>
    <p class="text">Notre record. On avait visiblement beaucoup de choses à se raconter.</p></div>` },

  { colors: ['#2b1150', '#8a2f6b', '#ff9a62'], html: () => `
    ${head('Qui ouvre et qui ferme le bal ?', 'Nos petits rituels')}
    ${stage('sunmoon')}
    <p class="text in" style="--d:2">Sur les journées où il y a eu des messages :</p>
    <div class="ritual card in" style="--d:3"><h2>Premier message</h2>${names(146, 110)}${bar(146, 110)}<p>Tom lance souvent la journée.</p></div>
    <div class="ritual card in" style="--d:5"><h2>Dernier message</h2>${names(106, 150)}${bar(106, 150)}<p>Auriane a souvent le dernier mot.</p></div>` },

  { colors: ['#3d0320', '#a30b4a', '#ff3d6e'], html: () => `
    <div class="center">${head('Les mots qui comptent', '« Je t’aime »')}</div>
    ${stage('bigheart')}
    <div class="center in" style="--d:3"><div class="giant">${count(94)}</div><p class="unit">fois</p></div>
    <div class="in" style="--d:4">${names(51, 43)}${bar(51, 43)}
    <p class="text center">Et sûrement encore plus ressenti. Touche le cœur ❤️</p></div>` },

  { colors: ['#0a1020', '#27325c', '#d6a54a'], html: () => `
    ${head('Quelques records', 'On a repoussé\nles limites.')}
    ${stage('infinity')}
    ${[['64 h 45 min', 'La plus longue pause<br>entre deux messages'], ['85 messages', 'La plus longue série<br>d’Auriane'], ['74 messages', 'La plus longue série<br>de Tom'], ['349 mots', 'Le plus long message, de Tom<br>27 mai à 23 h 40']]
      .map((x, i) => `<div class="record in" style="--d:${i + 2}"><strong>${x[0]}</strong><small>${x[1]}</small></div>`).join('')}
    <div class="bubble in" style="--d:7">Que les étoiles continuent de danser au-dessus de ton existence… ✨<footer>23:40<i>✓✓</i></footer></div>` },

  { colors: ['#1d0730', '#6d1e68', '#ff7aa8'], html: () => `
    <div class="center">${head('Et ce n’est que le début…', 'La suite\ns’écrit à deux.')}</div>
    ${stage('bigheart')}
    <div class="center"><blockquote class="in" style="--d:4">Au final, ce ne sont pas les statistiques qui comptent, mais toutes les petites conversations qui ont construit notre histoire. ❤️</blockquote>
    <p class="text in" style="--d:7;margin-top:12px">Merci pour tous ces messages. Et vivement les prochains.</p>
    <p class="couple in" style="--d:8">Tom ♥ Auriane</p></div>` }
];

/* ---------- Constellation : 1 point = 20 messages ---------- */
const $ = s => document.querySelector(s);
const root = document.documentElement, app = $('.experience'), story = $('#story'), canvas = $('#stars'), ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const TOTAL = Math.round(21924 / 20), TOM = Math.round(10915 / 20);
let width = 0, height = 0, shape = 'heart', box = null, born = performance.now();

function sprite(color) {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, '#fff'); r.addColorStop(.18, color); r.addColorStop(.45, color + '55'); r.addColorStop(1, color + '00');
  g.fillStyle = r; g.fillRect(0, 0, 32, 32); return c;
}
const sprites = [sprite('#8fdcff'), sprite('#ff9ac6')];
const dots = Array.from({ length: TOTAL }, (_, i) => ({
  who: i < TOM ? 0 : 1, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, free: false,
  size: 5 + Math.random() * 6, phase: Math.random() * 6.28
})).sort(() => Math.random() - .5);

/* Chaque forme est dessinée dans un carré 200 × 200 puis échantillonnée */
function heart(g, s = 1) {
  g.beginPath();
  for (let t = 0; t <= 6.3; t += .05) {
    const x = 16 * Math.sin(t) ** 3, y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    g.lineTo(100 + x * 5.8 * s, 95 + y * 5.8 * s);
  }
  g.fill();
}
const disc = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const erase = (g, fn) => { g.globalCompositeOperation = 'destination-out'; fn(); g.globalCompositeOperation = 'source-over'; };
const shapes = {
  heart, bigheart: heart,
  bubble(g) {
    g.beginPath(); g.roundRect(15, 30, 170, 115, 45); g.fill();
    g.beginPath(); g.moveTo(45, 125); g.lineTo(30, 180); g.lineTo(95, 140); g.fill();
    erase(g, () => [60, 100, 140].forEach(x => disc(g, x, 88, 13)));
  },
  duo(g) { disc(g, 50, 100, 47); disc(g, 150, 100, 47); },
  moon(g) { disc(g, 100, 100, 85); erase(g, () => disc(g, 138, 74, 72)); },
  sunmoon(g) {
    disc(g, 52, 100, 30); g.lineWidth = 8; g.strokeStyle = '#000';
    for (let a = 0; a < 6.2; a += .785) { g.beginPath(); g.moveTo(52 + Math.cos(a) * 39, 100 + Math.sin(a) * 39); g.lineTo(52 + Math.cos(a) * 50, 100 + Math.sin(a) * 50); g.stroke(); }
    disc(g, 152, 100, 40); erase(g, () => disc(g, 170, 87, 35));
  },
  burst(g) {
    for (let a = 0; a < 6.2; a += .524) { g.save(); g.translate(100, 100); g.rotate(a); g.beginPath(); g.moveTo(28, -3); g.lineTo(96, 0); g.lineTo(28, 3); g.fill(); g.restore(); }
    disc(g, 100, 100, 18);
  },
  infinity(g) {
    g.lineWidth = 17; g.strokeStyle = '#000'; g.beginPath();
    for (let t = 0; t <= 6.35; t += .05) { const d = 1 + Math.sin(t) ** 2; g.lineTo(100 + 90 * Math.cos(t) / d, 100 + 115 * Math.sin(t) * Math.cos(t) / d); }
    g.stroke();
  }
};
const cache = {};
function points(name) {
  if (cache[name]) return cache[name];
  const c = document.createElement('canvas'); c.width = c.height = 200;
  const g = c.getContext('2d'); shapes[name](g);
  const data = g.getImageData(0, 0, 200, 200).data, all = [];
  for (let y = 0; y < 200; y += 2) for (let x = 0; x < 200; x += 2) if (data[(y * 200 + x) * 4 + 3] > 128) all.push([x - 100, y - 100]);
  all.sort(() => Math.random() - .5);
  return cache[name] = all;
}

function aim() {
  const el = [...story.querySelectorAll('.slide:not(.leaving) .stage')].pop();
  if (!el) return;
  const a = el.getBoundingClientRect(), c = canvas.getBoundingClientRect();
  box = { x: a.left - c.left + a.width / 2, y: a.top - c.top + a.height / 2, scale: Math.max(.2, Math.min(a.width, a.height * 1.08) / 200) };
  const pts = points(shape);
  const half = [pts.filter(p => p[0] < 0), pts.filter(p => p[0] >= 0)];
  const used = [0, 0];
  dots.forEach((d, i) => {
    d.free = i % 7 === 0; // quelques étoiles restent dans le ciel
    if (d.free) { d.tx = Math.random() * width; d.ty = Math.random() * height; return; }
    const list = shape === 'duo' ? half[d.who] : pts;
    const p = list[used[shape === 'duo' ? d.who : 0]++ % list.length];
    d.tx = p[0] + (Math.random() - .5) * 2; d.ty = p[1] + (Math.random() - .5) * 2;
  });
}

function resize() {
  const r = canvas.getBoundingClientRect(), ratio = Math.min(devicePixelRatio || 1, 2);
  width = r.width; height = r.height;
  canvas.width = width * ratio; canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  aim();
}

function draw(now) {
  const calm = still.matches, t = now / 1000;
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'source-over';
  const beat = !calm && (shape === 'bigheart' || shape === 'heart') ? 1 + Math.max(0, Math.sin(t * 5.2)) ** 8 * .07 : 1;
  for (const d of dots) {
    let x = d.tx, y = d.ty;
    if (!d.free && box) { x = box.x + d.tx * box.scale * beat; y = box.y + d.ty * box.scale * beat; }
    if (!calm) { const amp = d.free ? 14 : 1.4; x += Math.sin(t * .8 + d.phase) * amp; y += Math.cos(t + d.phase) * amp; }
    if (calm) { d.x = x; d.y = y; }
    else { d.vx = (d.vx + (x - d.x) * .016) * .85; d.vy = (d.vy + (y - d.y) * .016) * .85; d.x += d.vx; d.y += d.vy; }
    const size = d.size * (d.free ? .8 : Math.min(1, .35 + (box ? box.scale : 1) * .55));
    ctx.globalAlpha = d.free ? .35 : .75 + Math.sin(t * 2 + d.phase) * .25;
    ctx.drawImage(sprites[d.who], d.x - size / 2, d.y - size / 2, size, size);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

/* ---------- Navigation ---------- */
const progress = $('#progress'), prev = $('#prev'), next = $('#next'), hint = $('#hint'), play = $('#play');
const DURATION = 8000;
let index = 0, playing = false, timer, remaining = DURATION, started = 0, aimTimer;
root.style.setProperty('--duration', DURATION + 'ms');
progress.innerHTML = slides.map(() => '<span><b></b></span>').join('');

function countUp(scope) {
  if (still.matches) return;
  scope.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count, decimals = Number.isInteger(end) ? 0 : 1, start = performance.now() + 250;
    const tick = now => {
      const p = Math.max(0, Math.min(1, (now - start) / 1500)), v = end * (1 - (1 - p) ** 4);
      el.textContent = v.toLocaleString('fr-FR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
      if (p < 1 && el.isConnected) requestAnimationFrame(tick);
    };
    el.textContent = '0'; requestAnimationFrame(tick);
  });
}

/* Réduit l'écran s'il est trop haut pour le téléphone */
function fit(slide) {
  slide.style.zoom = 1;
  let z = 1;
  while (slide.scrollHeight > slide.clientHeight + 1 && z > .6) slide.style.zoom = (z -= .04);
}

function show(back = false) {
  story.querySelectorAll('.slide').forEach(old => { old.classList.add('leaving'); old.classList.toggle('back', back); setTimeout(() => old.remove(), 350); });
  const s = slides[index], el = document.createElement('article');
  el.className = 'slide'; el.innerHTML = s.html();
  story.append(el);
  s.colors.forEach((c, i) => root.style.setProperty(`--bg${i + 1}`, c));
  shape = el.querySelector('.stage').dataset.shape;
  fit(el); aim(); countUp(el);
  clearTimeout(aimTimer); aimTimer = setTimeout(aim, 1300); // après les animations d'entrée
  [...progress.children].forEach((p, i) => { p.className = ''; void p.offsetWidth; p.className = i < index ? 'done' : i === index ? 'now' : ''; });
  const last = index === slides.length - 1;
  prev.disabled = index === 0;
  next.textContent = last ? '↻' : '→';
  next.setAttribute('aria-label', last ? 'Recommencer' : 'Écran suivant');
  hint.textContent = last ? 'Revivre notre histoire' : 'Touche l’écran ou glisse';
  remaining = DURATION; schedule();
}

function schedule() {
  clearTimeout(timer); started = performance.now();
  if (playing) timer = setTimeout(() => index < slides.length - 1 ? go(1) : setPlaying(false), remaining);
}
function setPlaying(on) {
  playing = on; app.classList.toggle('playing', on);
  play.textContent = on ? '❚❚ Pause' : '▶ Lecture auto';
  play.setAttribute('aria-pressed', on);
  if (on) show(); else clearTimeout(timer);
}
function hold(on) {
  if (!playing || app.classList.contains('paused') === on) return;
  app.classList.toggle('paused', on);
  if (on) { clearTimeout(timer); remaining -= performance.now() - started; } else schedule();
}
function go(step) {
  if (index + step < 0) return;
  index = (index + step) % slides.length;
  show(step < 0);
}

function hearts(x, y, n = 16) {
  if (still.matches) return;
  for (let i = 0; i < n; i++) {
    const h = document.createElement('span'), time = 900 + Math.random() * 900;
    h.className = 'float'; h.textContent = ['❤️', '💗', '💕', '✨'][i % 4];
    h.style.cssText = `left:${x}px;top:${y}px;font-size:${14 + Math.random() * 22}px;--x:${(Math.random() - .5) * 280}px;--y:${-80 - Math.random() * 260}px;--r:${(Math.random() - .5) * 90}deg;--time:${time}ms`;
    document.body.append(h); setTimeout(() => h.remove(), time);
  }
}

prev.onclick = () => go(-1);
next.onclick = () => go(1);
play.onclick = () => setPlaying(!playing);
document.addEventListener('keydown', e => {
  if (e.target.closest('button') && [' ', 'Enter'].includes(e.key)) return;
  if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); go(1); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
});

/* Toucher : droite = suivant, gauche = précédent, appui long = pause */
let down = null;
story.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; hold(true); });
story.addEventListener('pointercancel', () => { down = null; hold(false); });
window.addEventListener('pointerup', e => {
  if (!down) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y, long = performance.now() - down.t > 350;
  down = null; hold(false);
  if (e.target.closest('[data-next]')) return go(1);
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) return go(dx < 0 ? 1 : -1);
  if (long || Math.hypot(dx, dy) > 10) return;
  const r = story.getBoundingClientRect();
  if (shape === 'bigheart' && box && Math.hypot(e.clientX - r.left - box.x + 22, e.clientY - canvas.getBoundingClientRect().top - box.y) < 100 * box.scale) {
    hearts(e.clientX, e.clientY);
    dots.forEach(d => { d.vx += (Math.random() - .5) * 18; d.vy += (Math.random() - .5) * 18; });
    return;
  }
  go(e.clientX - r.left < r.width * .3 ? -1 : 1);
});
story.addEventListener('click', e => { if (e.detail === 0 && e.target.closest('[data-next]')) go(1); }); // clavier

window.addEventListener('resize', () => { const s = story.querySelector('.slide:not(.leaving)'); if (s) fit(s); resize(); });
document.fonts?.ready.then(() => { const s = story.querySelector('.slide:not(.leaving)'); if (s) fit(s); aim(); });

resize();
dots.forEach(d => { d.x = Math.random() * width; d.y = Math.random() * height; });
show();
requestAnimationFrame(draw);
