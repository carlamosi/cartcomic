// Comprueba que todas las rutas /assets/... y /favicon.svg usadas existen en public/.
// Uso: npm run check  (falla solo si falta algo imprescindible; lo pendiente se lista aparte)
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const pub = fileURLToPath(new URL('../public/', import.meta.url));
const files = ['index.html', '404.html', 'assets/js/main.js', 'assets/css/styles.css'];
const refs = new Set(['/assets/img/og.jpg', '/assets/audio/audio-tr.m4a', '/assets/img/hero/hero-escudo.webp', '/assets/img/hero/hero-car.webp']);
for (let k = 1; k <= 30; k++) refs.add(`/assets/img/comic/lamina-${String(k).padStart(2, '0')}.jpg`);
for (const f of files) for (const m of readFileSync(pub + f, 'utf8').matchAll(/\/(?:assets\/[\w\-./]+|favicon\.svg)/g)) if (/\.\w+$/.test(m[0])) refs.add(m[0]);
const optional = /^\/assets\/docs\//;
const bad = [], pending = [];
for (const r of [...refs].sort()) if (!existsSync(pub + r.slice(1))) (optional.test(r) ? pending : bad).push(r);
const walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
const upper = walk(pub).filter(f => /[A-Z\s]/.test(f.slice(pub.length)) && !f.includes('OFL-LICENSE'));
JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
console.log(`✔ ${refs.size - bad.length - pending.length} rutas correctas`);
if (pending.length) console.log(`⏳ ${pending.length} archivos de contenido pendientes (la web los tolera):\n  ` + pending.join('\n  '));
if (upper.length) console.log('⚠ Nombres con mayúsculas o espacios (Vercel distingue mayúsculas):\n  ' + upper.join('\n  '));
if (bad.length) { console.error('✖ Faltan archivos imprescindibles:\n  ' + bad.join('\n  ')); process.exit(1); }
