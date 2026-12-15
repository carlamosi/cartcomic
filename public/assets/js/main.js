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
    const r = b.getBoundingClientRect(), W = document.documentElement.clientWidth;
    box.style.left = Math.max(8, Math.min(r.left + r.width / 2 - box.offsetWidth / 2, W - box.offsetWidth - 8)) + scrollX + 'px';
    box.style.top = r.bottom + scrollY + 8 + 'px';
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
  document.querySelector('.cast')?.addEventListener('scroll', hide);
})();

/* Visor del cómic */
(() => {
  const v = $('viewer'); if (!v) return;
  const T = ["Portada", "Nuestro sistema de defensa", "El reconocimiento", "Pero a veces se equivoca", "Autoinmunidad", "No todas son iguales", "¿Qué es la esclerosis sistémica?", "No es solo la piel", "Tres protagonistas", "Vasos sanguíneos", "La célula B", "¿Qué es CD19?", "El fibroblasto", "Todo está conectado", "Una idea que ya existe", "¿Qué es una célula T?", "El receptor CAR", "Pasos 1: obtención de linfocitos T", "Pasos 2 y 3: modificación y expansión", "Pasos 4 y 5: linfodepleción e infusión", "La búsqueda", "¡Reconocimiento!", "La limpieza y el reinicio", "¿Y qué tiene que ver con la esclerodermia?", "Lo que hay hoy", "Esto todavía se está estudiando", "La gran pregunta", "El final", "Créditos y código QR", "Contraportada"];
  /* Lectura viñeta a viñeta (móvil): por lámina, el texto de cabecera y los recortes [x, y, ancho, alto] en % */
  const Z = {
    2: ['Una de sus funciones es reconocer aquello que puede hacernos daño', [31,19,49,22], [6,33,33,64], [43,35,22,62], [67,35,32,62]],
    3: ['Cuando detecta un verdadero peligro, actúa', [10,21,50,74], [55,29,43,62]],
    4: ['Cuando el sistema de defensa confunde lo propio con lo extraño', [11,24,44,74], [60,31,38,66]],
    5: ['Cuando el sistema inmunitario reacciona contra estructuras del propio organismo, hablamos de autoinmunidad', [2,31,50,66], [47,31,52,66]],
    6: ['Cada una puede afectar al organismo de una manera diferente', [13,26,20,67], [34,26,20,67], [54,26,20,67], [75,26,20,67]],
    7: ['Skleros = duro, derma = piel: piel dura', [6,27,31,30], [36,27,31,30], [67,27,32,30], [6,58,55,33], [44,58,54,33]],
    8: ['Puede afectar a diferentes órganos y sistemas', [18,27,60,31], [18,51,60,38]],
    9: ['En la Esclerosis Sistémica o Esclerodermia intervienen procesos vasculares, inmunitarios y fibróticos', [8,21,29,73], [37,21,32,73], [69,21,27,73]],
    10: ['Los vasos sanguíneos, sobre todo los pequeños, sufren daños que disminuyen el flujo de sangre y oxígeno a los tejidos', [12,35,50,52], [54,57,39,38]],
    11: ['Las células B forman parte importante de la respuesta inmunitaria. En la Esclerodermia, pueden estar alteradas y activarse de forma anormal', [7,28,48,66], [61,29,34,66]],
    12: ['CD19 es una proteína que se encuentra en la superficie de muchas células B. Es como una pequeña «señal» que permite reconocerlas', [4,27,45,66], [57,32,36,40], [54,71,44,21]],
    13: ['El fibroblasto es una célula del tejido conectivo que fabrica matriz extracelular para dar soporte y mantener los tejidos sanos. En la Esclerodermia se produce un exceso de matriz (especialmente colágeno), causando fibrosis y daño en órganos', [5,31,50,62], [45,36,54,57]],
    14: ['Cada protagonista alimenta a los otros dos', [29,19,42,16], [61,34,38,49], [4,34,39,49], [31,38,40,55]],
    15: ['Esta estrategia ya ha demostrado resultados en determinados cánceres', [8,28,33,57], [34,21,38,55], [65,27,34,57]],
    16: ['Las células T forman parte del sistema inmunitario. En el laboratorio, modificamos la célula T para convertirla en una CAR-T', [11,24,37,70], [53,23,43,72]],
    17: ['El CAR es un receptor diseñado para reconocer una diana específica', [18,27,75,29], [18,55,75,35]],
    18: ['', [9,21,80,58], [21,86,60,12]],
    19: ['', [1,13,49,83], [51,13,48,83]],
    20: ['', [1,13,49,83], [51,13,48,83]],
    21: ['La CAR-T viaja por el cuerpo buscando su diana', [5,16,33,38], [36,23,36,72]],
    22: ['Cuando la CAR-T reconoce CD19, se activa y elimina la célula B CD19+', [1,24,50,71], [51,24,48,71]],
    23: ['Después de eliminar las células B con CD19', [1,19,50,75], [52,19,47,81]],
    24: ['Al reducir las células B, pueden disminuir las señales que contribuyen a la inflamación y a la activación de los fibroblastos', [2,30,48,29], [51,30,48,29], [2,62,48,35], [51,62,48,35]],
    25: ['Los tratamientos actuales ayudan, pero todavía no curan', [7,22,39,73], [54,22,42,70]],
    26: ['En la esclerosis sistémica, la terapia CAR-T es experimental', [3,21,51,39], [47,21,52,39], [2,71,33,26], [35,71,33,26], [68,71,32,26]],
    27: ['¿La terapia CAR-T puede modificar realmente el curso de la enfermedad?', [6,20,29,70], [37,20,31,70], [68,20,31,70]],
    28: ['Todavía no conocemos el final de esta historia… pero ahora estamos empezando a escribirla', [4,31,45,66], [45,40,53,55]]
  };
  const B = [[2, 6], [7, 14], [15, 17], [18, 23], [24, 28]];
  const stage = $('stage'), prev = $('prev'), next = $('next'), num = $('num'), ttl = $('ttl'), strip = $('ths'), fs = $('fs'), wrap = $('vw');
  const chapters = [...document.querySelectorAll('#leg [data-go]')];
  const n = T.length, src = k => `/assets/img/comic/lamina-${String(k + 1).padStart(2, '0')}.jpg`;
  const block = k => B.findIndex(([a, z]) => k + 1 >= a && k + 1 <= z) + 1;
  const zm = $('zm'), intro = $('intro'), small = matchMedia('(max-width: 700px)');
  let i = 0, started = false, zoom = false, p = 0;
  const panels = k => (Z[k + 1] || ['']).slice(1);

  /* Encuadra la viñeta p (0 = lámina entera) y pone al día los controles */
  function frame() {
    const im = stage.querySelector('img'), list = panels(i);
    prev.disabled = i === 0 && !(zoom && p);
    next.disabled = i === n - 1;
    ttl.textContent = zoom && p ? `Viñeta ${p}/${list.length}` : T[i];
    intro.textContent = (Z[i + 1] || [''])[0];
    intro.hidden = !zoom || !intro.textContent;
    if (!zoom) { im.removeAttribute('style'); return; }
    const W = stage.clientWidth, H = stage.clientHeight, h0 = W * 782 / 1101;
    const [x, y, w, h] = p ? list[p - 1] : [0, 0, 100, 100];
    const s = Math.min(100 / w, H * 100 / (h * h0), 3);
    im.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${h0}px;transform-origin:0 0;transform:translate(${W / 2 - (x + w / 2) / 100 * W * s}px,${H / 2 - (y + h / 2) / 100 * h0 * s}px) scale(${s})`;
  }
  function go(d) {
    if (!zoom) return show(i + d, true);
    if (p + d >= 0 && p + d <= panels(i).length) { p += d; return frame(); }
    const from = i;
    show(i + d, true);
    if (i !== from && d < 0) { p = panels(i).length; frame(); }
  }
  function setZoom(on) {
    if (on === zoom) return;
    zoom = on; p = 0;
    v.classList.toggle('zm', on);
    zm.setAttribute('aria-pressed', on);
    frame();
  }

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
    num.textContent = i + 1; p = 0; frame();
    if (document.activeElement === prev && prev.disabled) next.focus();
    if (document.activeElement === next && next.disabled) prev.focus();
    ticks.forEach((t, x) => t.classList.toggle('cur', x === i));
    const b = block(i);
    chapters.forEach((c, x) => x + 1 === b ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'));
    [i + 1, i - 1].forEach(x => { if (x >= 0 && x < n) new Image().src = src(x); });
    if (user) { store.set('lamina', i); history.replaceState(null, '', '#lamina-' + (i + 1)); }
  }
  prev.onclick = () => go(-1);
  next.onclick = () => go(1);
  zm.onclick = () => setZoom(!zoom);
  small.addEventListener('change', () => { if (!small.matches) setZoom(false); });
  new ResizeObserver(() => { if (zoom) frame(); }).observe(stage);
  chapters.forEach(c => c.addEventListener('click', () => show(+c.dataset.go - 1, true)));

  const key = e => {
    const m = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: n - 1 }[e.key];
    if (m !== undefined) { e.preventDefault(); e.key.startsWith('Arrow') ? go(m - i) : show(m, true); }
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
    else if (zoom && Math.abs(dx) < 10 && Math.abs(dy) < 10) go(1);
  });

  /* Pantalla completa: nativa si existe; si no (iPhone), simulada */
  let native = false, auto = false;
  const isFull = () => v.classList.contains('full');
  function setFull(on) {
    if (on === isFull()) return;
    if (on) setZoom(false);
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
  const play = $('play'), seek = $('seek'), cur = $('cur'), dur = $('dur'), wave = $('wave'), H = [...wave.querySelectorAll('i')].map(b => b.style.height), spd = $('spd');
  let bars = [];
  const fmt = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  let seeking = false, saved = 0;
  const paint = (t = a.currentTime) => {
    const d = a.duration || 0, k = d ? Math.round(t / d * bars.length) : 0;
    if (!seeking) seek.value = d ? t / d * 1000 : 0;
    seek.setAttribute('aria-valuetext', `${fmt(t)} de ${fmt(d)}`);
    cur.textContent = fmt(t);
    bars.forEach((b, x) => b.classList.toggle('on', x < k));
  };
  /* tantas barras como quepan, para que la onda ocupe todo el recuadro */
  new ResizeObserver(() => {
    const k = Math.max(20, Math.floor(wave.clientWidth / 7));
    if (k === bars.length) return;
    wave.querySelectorAll('i').forEach(b => b.remove());
    bars = Array.from({ length: k }, (_, x) => Object.assign(document.createElement('i'), { style: `height:${H[x % H.length]}` }));
    wave.append(...bars); paint();
  }).observe(wave);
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
