/* Cómic o audio · interacciones. Sin dependencias. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const live = location.protocol.startsWith('http');
const missing = (url, fn) => live && fetch(url, { method: 'HEAD' }).then(r => r.ok, () => false).then(ok => { if (!ok) fn(); });

/* Aparición escalonada. Al terminar se retira .reveal para que el hover responda al instante. */
const countUp = (el, wait) => {
  const b = el.matches('.stat') && el.querySelector('b'), m = b && b.textContent.match(/^(\d+)(.*)$/);
  if (!m || reduce) return;
  const end = +m[1], tail = m[2];
  b.textContent = '0' + tail;
  setTimeout(() => {
    const t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(end * (1 - (1 - p) ** 3)) + tail; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }, wait + 150);
};
const io = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, n) => {
    const el = e.target, wait = reduce ? 0 : Math.min(n, 4) * 80;
    io.unobserve(el);
    el.style.transitionDelay = wait + 'ms';
    el.classList.add('in');
    countUp(el, wait);
    if (!reduce) el.addEventListener('transitionend', ev => {
      if (ev.target === el && ev.propertyName === 'opacity') { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }
    }, { once: true });
  });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* Menú: sección activa (y centrada en móvil), sombra y barra de progreso */
const bar = document.querySelector('.nav'), navEl = document.querySelector('.nav nav');
const links = [...document.querySelectorAll('.nav nav a')];
const so = new IntersectionObserver(e => e.forEach(x => {
  if (!x.isIntersecting) return;
  links.forEach(a => {
    const on = a.getAttribute('href') === '#' + x.target.id;
    a.classList.toggle('on', on);
    on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    if (on && navEl.scrollWidth > navEl.clientWidth) navEl.scrollTo({ left: a.offsetLeft - (navEl.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
  });
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => so.observe(s));
let queued = false;
const onScroll = () => {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
  bar.classList.toggle('stuck', scrollY > 8);
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* Imágenes reales en lugar de marcadores, en cuanto existan */
document.querySelectorAll('[data-img]').forEach(ph => {
  const im = new Image();
  im.onload = () => { im.className = 'pic'; im.alt = ph.dataset.alt || ''; ph.replaceWith(im); };
  im.src = ph.dataset.img;
});

/* Vídeo, audio y PDF: si aún no están subidos, avisan en lugar de fallar */
const vid = document.querySelector('.video video');
if (vid) missing(vid.querySelector('source').getAttribute('src'), () => {
  const d = document.createElement('div'); d.className = 'ph ph--video'; d.innerHTML = '<span>Vídeo disponible próximamente</span>'; vid.replaceWith(d);
});
const aud = document.querySelector('audio');
if (aud) missing(aud.getAttribute('src'), () => {
  const s = document.createElement('span'); s.className = 'note'; s.textContent = 'Audio disponible próximamente.'; aud.parentElement.replaceChildren(s);
});
const pdf = document.querySelector('a[download]');
if (pdf) missing(pdf.getAttribute('href'), () => {
  pdf.removeAttribute('href'); pdf.removeAttribute('download'); pdf.setAttribute('aria-disabled', 'true'); pdf.textContent = 'PDF disponible próximamente';
});

/* Visor del cómic */
(() => {
const v = $('viewer'); if (!v) return;
const T = ['Nuestro sistema de defensa','El reconocimiento','Pero a veces se equivoca','Autoinmunidad','No todas son iguales','No es solo la piel','Tres protagonistas','Vasos sanguíneos','El fibroblasto','La célula B','¿Qué es CD19?','Una idea que ya existe','¿Qué es una célula T?','El receptor CAR','Pasos del tratamiento (2 y 3)','Pasos del tratamiento (4 y 5)','La búsqueda','¡Reconocimiento!','¿Y qué tiene que ver esto con la esclerodermia?','La gran pregunta','El final'];
const B = [[1,3],[4,9],[10,12],[13,18],[19,21]];
const stage = $('stage'), prev = $('prev'), next = $('next'), count = $('count'), fill = $('fill'), th = $('thumbs'), fs = $('fs');
const n = T.length, src = k => `/assets/img/comic/lamina-${String(k + 1).padStart(2, '0')}.jpg`;
let i = 0, started = false;
const ph = k => { const d = document.createElement('div'); d.className = 'ph'; d.innerHTML = `<span>Lámina ${k + 1}<br><small>${src(k)}</small></span>`; return d; };
function slide(k) {
  const f = document.createElement('figure'), im = new Image();
  im.alt = `Lámina ${k + 1}: ${T[k]}`; im.decoding = 'async'; im.onerror = () => im.replaceWith(ph(k)); im.src = src(k);
  const c = document.createElement('figcaption'); c.textContent = `Lámina ${k + 1} · ${T[k]}`;
  f.append(im, c); return f;
}
const thumbs = T.map((t, k) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'thumb'; b.textContent = k + 1;
  b.dataset.b = B.findIndex(([a, z]) => k + 1 >= a && k + 1 <= z) + 1;
  b.setAttribute('aria-label', `Ir a la lámina ${k + 1}: ${t}`);
  b.onclick = () => k !== i && show(k);
  th.append(b); return b;
});
const bump = side => { stage.classList.remove('bump-l', 'bump-r'); void stage.offsetWidth; stage.classList.add('bump-' + side); };
stage.addEventListener('animationend', e => { if (e.target === stage) stage.classList.remove('bump-l', 'bump-r'); });
function show(k) {
  const j = Math.max(0, Math.min(n - 1, k));
  if (started && j === i) { if (!reduce) bump(k < i ? 'l' : 'r'); return; }
  stage.dataset.dir = !started ? 'none' : j > i ? 'next' : 'prev';
  started = true; i = j;
  stage.replaceChildren(slide(i));
  count.textContent = `${i + 1} / ${n}`;
  fill.style.width = `${(i + 1) / n * 100}%`;
  prev.disabled = i === 0; next.disabled = i === n - 1;
  if (document.activeElement === prev && prev.disabled) next.focus();
  if (document.activeElement === next && next.disabled) prev.focus();
  thumbs.forEach((b, x) => b.setAttribute('aria-current', x === i));
  [i + 1, i - 1].forEach(x => { if (x >= 0 && x < n) new Image().src = src(x); });
}
prev.onclick = () => show(i - 1); next.onclick = () => show(i + 1);
v.addEventListener('keydown', e => { const m = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: n - 1 }[e.key]; if (m !== undefined) { e.preventDefault(); show(m); } });
let x0 = null;
stage.addEventListener('pointerdown', e => x0 = e.clientX);
stage.addEventListener('pointercancel', () => x0 = null);
stage.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 50) show(i + (d < 0 ? 1 : -1)); });
if (v.requestFullscreen) {
  fs.onclick = () => document.fullscreenElement ? document.exitFullscreen() : v.requestFullscreen();
  document.addEventListener('fullscreenchange', () => {
    const on = document.fullscreenElement === v;
    fs.textContent = on ? '⤡' : '⤢'; fs.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa');
  });
} else fs.hidden = true;
show(0);
})();

/* Fotos del proceso */
(() => {
const lb = $('lightbox'); if (!lb) return;
document.querySelectorAll('.photo img').forEach(im => { const miss = () => im.classList.add('miss'); if (im.complete && !im.naturalWidth) miss(); else im.addEventListener('error', miss); });
document.querySelectorAll('.photo button').forEach(b => b.addEventListener('click', () => {
  const im = b.querySelector('img'); if (im.classList.contains('miss')) return;
  const big = lb.querySelector('img'); big.src = b.dataset.full; big.alt = im.alt;
  lb.querySelector('p').textContent = b.querySelector('.cap').textContent; lb.showModal();
}));
$('lbx').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();
