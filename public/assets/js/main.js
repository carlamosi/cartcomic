const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const links=[...document.querySelectorAll('.nav nav a')];
const so=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>so.observe(s));

/* Visor del cómic */
(()=>{
const T=['Nuestro sistema de defensa','El reconocimiento','Pero a veces se equivoca','Autoinmunidad','No todas son iguales','No es solo la piel','Tres protagonistas','Vasos sanguíneos','El fibroblasto','La célula B','¿Qué es CD19?','Una idea que ya existe','¿Qué es una célula T?','El receptor CAR','Pasos del tratamiento (2 y 3)','Pasos del tratamiento (4 y 5)','La búsqueda','¡Reconocimiento!','¿Y qué tiene que ver esto con la esclerodermia?','La gran pregunta','El final'];
const B=[[1,3],[4,9],[10,12],[13,18],[19,21]];
const v=document.getElementById('viewer');if(!v)return;
const $=id=>document.getElementById(id),stage=$('stage'),prev=$('prev'),next=$('next'),count=$('count'),fill=$('fill'),th=$('thumbs'),fs=$('fs');
let i=0;const n=T.length,src=k=>`/assets/img/comic/lamina-${String(k+1).padStart(2,'0')}.jpg`;
const ph=k=>{const d=document.createElement('div');d.className='ph';d.innerHTML=`<span>Lámina ${k+1}<br><small>${src(k)}</small></span>`;return d};
function slide(k){const f=document.createElement('figure'),im=new Image();im.alt=`Lámina ${k+1}: ${T[k]}`;im.decoding='async';im.onerror=()=>im.replaceWith(ph(k));im.src=src(k);const c=document.createElement('figcaption');c.textContent=`Lámina ${k+1} · ${T[k]}`;f.append(im,c);return f}
const thumbs=T.map((t,k)=>{const b=document.createElement('button');b.type='button';b.className='thumb';b.textContent=k+1;b.dataset.b=B.findIndex(([a,z])=>k+1>=a&&k+1<=z)+1;b.setAttribute('aria-label',`Ir a la lámina ${k+1}: ${t}`);b.onclick=()=>show(k);th.append(b);return b});
function show(k){i=Math.max(0,Math.min(n-1,k));stage.replaceChildren(slide(i));count.textContent=`${i+1} / ${n}`;fill.style.width=`${(i+1)/n*100}%`;prev.disabled=i===0;next.disabled=i===n-1;thumbs.forEach((b,j)=>b.setAttribute('aria-current',j===i));[i+1,i-1].forEach(j=>{if(j>=0&&j<n)new Image().src=src(j)})}
prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);
v.addEventListener('keydown',e=>{const m={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:n-1}[e.key];if(m!==undefined){e.preventDefault();show(m)}});
let x0=null;stage.addEventListener('pointerdown',e=>x0=e.clientX);stage.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)show(i+(d<0?1:-1))});
if(v.requestFullscreen)fs.onclick=()=>document.fullscreenElement?document.exitFullscreen():v.requestFullscreen();else fs.hidden=true;
show(0);
})();

/* Fotos del proceso */
(()=>{
const lb=document.getElementById('lightbox');if(!lb)return;
document.querySelectorAll('.photo img').forEach(im=>{const miss=()=>im.classList.add('miss');if(im.complete&&!im.naturalWidth)miss();else im.addEventListener('error',miss)});
document.querySelectorAll('.photo button').forEach(b=>b.addEventListener('click',()=>{const im=b.querySelector('img');if(im.classList.contains('miss'))return;const big=lb.querySelector('img');big.src=b.dataset.full;big.alt=im.alt;lb.querySelector('p').textContent=b.querySelector('.cap').textContent;lb.showModal()}));
document.getElementById('lbx').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
})();
