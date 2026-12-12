/* CAR-T a mano · interacciones. Sin dependencias. */
const $ = id => document.getElementById(id);
const store = {
  get: k => { try { return localStorage.getItem('cartcomic:' + k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem('cartcomic:' + k, v); } catch { /* modo privado */ } }
};
const swap = (btn, icon) => btn.querySelector('use').setAttribute('href', '#i-' + icon);

/* Menú: sección activa */
(() => {
  const links = [...document.querySelectorAll('.menu a')];
  let cur = '';
  const mark = id => {
    cur = id;
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('on', on);
      on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    });
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) mark(e.target.id);
    else if (e.target.id === cur) mark('');
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
})();

/* Compartir */
(() => {
  const btn = $('share'), toast = $('toast'); let t;
  const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(t); t = setTimeout(() => toast.classList.remove('on'), 2200); };
  btn.addEventListener('click', async () => {
    const data = { title: document.title, text: 'La terapia CAR-T, contada en cómic y en audio', url: location.origin + '/' };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.url); say('Enlace copiado'); }
    } catch (e) { if (e.name !== 'AbortError') say('No se ha podido compartir'); }
  });
})();

/* Glosario: se ve al pasar el ratón, al enfocar o al tocar */
(() => {
  const box = $('gdef'), words = [...document.querySelectorAll('.gl')]; let open = null;
  const hide = () => { if (!open) return; open.setAttribute('aria-expanded', 'false'); open.removeAttribute('aria-describedby'); open = null; box.hidden = true; };
  const show = b => {
    if (open === b) return;
    hide(); open = b;
    b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-describedby', 'gdef');
    const t = document.createElement('b'); t.textContent = b.textContent;
    box.replaceChildren(t, ' ' + b.dataset.def); box.hidden = false;
    const p = box.parentElement.getBoundingClientRect(), r = b.getBoundingClientRect();
    box.style.left = Math.max(0, Math.min(r.left - p.left + r.width / 2 - box.offsetWidth / 2, p.width - box.offsetWidth)) + 'px';
    box.style.top = r.bottom - p.top + 8 + 'px';
  };
  words.forEach(b => {
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(b); });
    b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
    b.addEventListener('focus', () => show(b));
    b.addEventListener('blur', hide);
    b.addEventListener('click', () => show(b));
  });
  document.addEventListener('pointerdown', e => { if (!words.includes(e.target)) hide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  addEventListener('resize', hide);
})();

/* Visor del cómic */
(() => {
  const v = $('viewer'); if (!v) return;
  const T = ["Portada", "Nuestro sistema de defensa", "El reconocimiento", "Pero a veces se equivoca", "Autoinmunidad", "No todas son iguales", "¿Qué es la esclerosis sistémica?", "No es solo la piel", "Tres protagonistas", "Vasos sanguíneos", "La célula B", "¿Qué es CD19?", "El fibroblasto", "Todo está conectado", "Una idea que ya existe", "¿Qué es una célula T?", "El receptor CAR", "Pasos 1: obtención de linfocitos T", "Pasos 2 y 3: modificación y expansión", "Pasos 4 y 5: linfodepleción e infusión", "La búsqueda", "¡Reconocimiento!", "La limpieza y el reinicio", "¿Y qué tiene que ver con la esclerodermia?", "Lo que hay hoy", "Esto todavía se está estudiando", "La gran pregunta", "El final", "Créditos y código QR", "Contraportada"];
  const B = [[2, 6], [7, 14], [15, 17], [18, 23], [24, 28]];
  const stage = $('stage'), prev = $('prev'), next = $('next'), num = $('num'), ttl = $('ttl'), strip = $('ths'), fs = $('fs'), wrap = $('vw');
  const chapters = [...document.querySelectorAll('#leg [data-go]')];
  const n = T.length, src = k => `/assets/img/comic/lamina-${String(k + 1).padStart(2, '0')}.jpg`;
  const block = k => B.findIndex(([a, z]) => k + 1 >= a && k + 1 <= z) + 1;
  let i = 0, started = false;

  const ticks = T.map((_, k) => { const t = document.createElement('i'); if (block(k)) t.className = 'b' + block(k); strip.append(t); return t; });

  function slide(k) {
    const f = document.createElement('figure'), im = new Image();
    im.alt = `Lámina ${k + 1}: ${T[k]}`; im.decoding = 'async'; im.draggable = false; im.src = src(k);
    f.append(im); return f;
  }
  const bump = side => { stage.classList.remove('bump-l', 'bump-r'); void stage.offsetWidth; stage.classList.add('bump-' + side); };
  stage.addEventListener('animationend', e => { if (e.target === stage) stage.classList.remove('bump-l', 'bump-r'); });

  function show(k, user) {
    const j = Math.max(0, Math.min(n - 1, k));
    if (started && j === i) { if (user) bump(k < i ? 'l' : 'r'); return; }
    stage.dataset.dir = !started ? 'none' : j > i ? 'next' : 'prev';
    started = true; i = j;
    stage.replaceChildren(slide(i));
    num.textContent = i + 1; ttl.textContent = T[i];
    prev.disabled = i === 0; next.disabled = i === n - 1;
    if (document.activeElement === prev && prev.disabled) next.focus();
    if (document.activeElement === next && next.disabled) prev.focus();
    ticks.forEach((t, x) => t.classList.toggle('cur', x === i));
    const b = block(i);
    chapters.forEach((c, x) => x + 1 === b ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'));
    [i + 1, i - 1].forEach(x => { if (x >= 0 && x < n) new Image().src = src(x); });
    if (user) { store.set('lamina', i); history.replaceState(null, '', '#lamina-' + (i + 1)); }
  }
  prev.onclick = () => show(i - 1, true);
  next.onclick = () => show(i + 1, true);
  chapters.forEach(c => c.addEventListener('click', () => show(+c.dataset.go - 1, true)));

  const key = e => {
    const m = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: n - 1 }[e.key];
    if (m !== undefined) { e.preventDefault(); show(m, true); }
  };
  v.addEventListener('keydown', key);
  document.addEventListener('keydown', e => { if (isFull() && !v.contains(e.target)) key(e); });

  /* Deslizar: solo si el gesto es sobre todo horizontal */
  let x0 = null, y0 = 0;
  stage.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
  stage.addEventListener('pointercancel', () => x0 = null);
  stage.addEventListener('pointerup', e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(i + (dx < 0 ? 1 : -1), true);
  });

  /* Pantalla completa: nativa si existe; si no (iPhone), simulada */
  let native = false, auto = false;
  const isFull = () => v.classList.contains('full');
  function setFull(on) {
    if (on === isFull()) return;
    if (on) wrap.style.height = wrap.offsetHeight + 'px'; else wrap.style.height = '';
    v.classList.toggle('full', on);
    document.documentElement.classList.toggle('noscroll', on);
    swap(fs, on ? 'x' : 'big');
    fs.setAttribute('aria-label', on ? 'Cerrar pantalla completa' : 'Pantalla completa');
    if (!on) auto = false;
  }
  async function enter() {
    if (v.requestFullscreen && document.fullscreenEnabled) {
      try {
        await v.requestFullscreen({ navigationUI: 'hide' });
        native = true;
        try { await screen.orientation.lock('landscape'); } catch { /* no disponible */ }
        return;
      } catch { /* cae a la versión simulada */ }
    }
    setFull(true);
  }
  function exit() {
    if (document.fullscreenElement === v) document.exitFullscreen();
    else setFull(false);
  }
  fs.onclick = () => isFull() ? exit() : enter();
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === v) { setFull(true); return; }
    if (native) { native = false; setFull(false); try { screen.orientation.unlock(); } catch { /* nada */ } }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isFull() && !native) setFull(false); });

  /* Al girar el móvil con el visor a la vista, se abre solo */
  const land = matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
  let seen = 0;
  new IntersectionObserver(([e]) => seen = e.intersectionRatio, { threshold: [0, .25, .5, .75, 1] }).observe(v);
  land.addEventListener('change', e => {
    if (e.matches && seen >= .4 && !isFull()) { setFull(true); auto = true; }
    else if (!e.matches && auto && isFull()) exit();
  });

  /* Arranque: enlace a una lámina > última vista > portada */
  const h = location.hash.match(/^#lamina-(\d+)$/), saved = +store.get('lamina');
  if (h && +h[1] >= 1 && +h[1] <= n) { show(+h[1] - 1); requestAnimationFrame(() => v.scrollIntoView({ block: 'center' })); }
  else show(saved > 0 && saved < n ? saved : 0);
})();

/* Audio */
(() => {
  const a = $('au'); if (!a) return;
  const play = $('play'), seek = $('seek'), cur = $('cur'), dur = $('dur'), bars = [...document.querySelectorAll('#wave i')], spd = $('spd');
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  let seeking = false, saved = 0;
  const paint = (t = a.currentTime) => {
    const d = a.duration || 0, k = d ? Math.round(t / d * bars.length) : 0;
    if (!seeking) seek.value = d ? t / d * 1000 : 0;
    seek.setAttribute('aria-valuetext', `${fmt(t)} de ${fmt(d)}`);
    cur.textContent = fmt(t);
    bars.forEach((b, x) => b.classList.toggle('on', x < k));
  };
  a.addEventListener('loadedmetadata', () => {
    dur.textContent = fmt(a.duration);
    const t = +store.get('audio');
    if (t > 5 && t < a.duration - 5) a.currentTime = t;
    paint();
  });
  a.addEventListener('timeupdate', () => {
    paint();
    if (a.currentTime - saved > 2 || a.currentTime < saved) { saved = a.currentTime; store.set('audio', saved.toFixed(1)); }
  });
  a.addEventListener('play', () => { swap(play, 'pause'); play.setAttribute('aria-label', 'Pausar'); const vd = document.querySelector('.video video'); if (vd) vd.pause(); });
  a.addEventListener('pause', () => { swap(play, 'play'); play.setAttribute('aria-label', 'Reproducir'); store.set('audio', a.currentTime.toFixed(1)); });
  a.addEventListener('ended', () => { a.currentTime = 0; store.set('audio', 0); });
  a.addEventListener('error', () => { play.disabled = true; seek.disabled = true; $('aumsg').hidden = false; });
  play.onclick = () => a.paused ? a.play().catch(() => { $('aumsg').hidden = false; }) : a.pause();
  seek.addEventListener('input', () => {
    seeking = true;
    const t = seek.value / 1000 * (a.duration || 0);
    a.currentTime = t; paint(t);
  });
  seek.addEventListener('change', () => { seeking = false; });
  const rates = [1, 1.25, 1.5, 0.75];
  spd.onclick = () => {
    a.playbackRate = rates[(rates.indexOf(a.playbackRate) + 1) % rates.length];
    spd.textContent = String(a.playbackRate).replace('.', ',') + '×';
  };
  const vd = document.querySelector('.video video');
  if (vd) vd.addEventListener('play', () => a.pause());
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'La terapia CAR-T, en audio', artist: 'Cloe Monté Sihuro', artwork: [{ src: '/assets/img/og.jpg', sizes: '1200x630', type: 'image/jpeg' }] });
    navigator.mediaSession.setActionHandler('play', () => a.play());
    navigator.mediaSession.setActionHandler('pause', () => a.pause());
    navigator.mediaSession.setActionHandler('seekbackward', () => a.currentTime = Math.max(0, a.currentTime - 10));
    navigator.mediaSession.setActionHandler('seekforward', () => a.currentTime = Math.min(a.duration || 0, a.currentTime + 10));
  }
})();

/* Fotos del proceso */
(() => {
  const lb = $('lightbox'); if (!lb) return;
  document.querySelectorAll('.photo button').forEach(b => b.addEventListener('click', () => {
    const im = b.querySelector('img'), big = lb.querySelector('img');
    big.src = b.dataset.full; big.alt = im.alt;
    lb.querySelector('p').textContent = b.querySelector('.cap').textContent;
    lb.showModal();
  }));
  $('lbx').onclick = () => lb.close();
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();

/* Al existir el archivo, el aviso "pronto" se cambia por los enlaces al PDF */
fetch('/assets/docs/trabajo-de-investigacion.pdf', { method: 'HEAD' })
  .then(r => { if (r.ok && /pdf/.test(r.headers.get('content-type') || '')) document.querySelectorAll('[data-pdf],[data-nopdf]').forEach(el => el.hidden = !el.hidden); })
  .catch(() => {});
