---
name: car-t-a-mano
description: Marca «CAR-T a mano» (TR cómic frente a audio sobre CAR-T). Úsala para diapositivas, pósters o documentos de este trabajo, sobre todo la presentación de la defensa.
---

# CAR-T a mano · identidad de marca

Todo lo necesario está en esta carpeta. No inventes colores, fuentes, cifras ni ilustraciones: usa los de aquí.

## Cómo hacer las diapositivas

1. Pregunta en qué idioma es la defensa (castellano o catalán) y cuántos minutos dura. Los textos de aquí están en castellano.
2. Parte de `assets/plantilla/defensa-car-t.pptx`: 12 diapositivas ya montadas, con notas del orador, colores y fuentes en el tema y todo en piezas sueltas editables. Edítala en vez de empezar de cero. Si va a Canva, sigue `references/canva.md`.
3. Elige ilustraciones con `references/catalogo.md` y cifras solo de `references/datos.md`.
4. Antes de entregar, mira cada diapositiva renderizada: nada cortado ni solapado.

- `references/datos.md`: pregunta, método, resultados, límites y conclusión. Única fuente de cifras.
- `references/diapositivas.md`: plantilla 16:9, composiciones y guion de la defensa.
- `references/catalogo.md`: qué hay en cada lámina y personaje.
- `references/web.md`: identidad completa de la web (color por sección, tipografía, iconos, componentes, movimiento, accesibilidad); CSS en `assets/web/`.
- `references/canva.md`: cómo llevarlo a Canva sin que se rompa.
- `references/memoria.pdf`: el trabajo completo (22 páginas), para detalles y bibliografía.
- `assets/plantilla/`: presentación base en PowerPoint.
- `assets/iconos/`, `assets/qr/`: iconos de bloque y QR a la web.
- `assets/logo/`: símbolo y logotipo (SVG y PNG).
- `assets/fuentes/`: Open Sauce Sans (TTF, licencia OFL).
- `assets/laminas/`, `assets/personajes/`, `assets/proceso/`, `assets/portada/`: ilustraciones y fotos originales.
- `assets/tokens.json`: colores y medidas para usar desde código.

## 1. Idea

**Ciencia explicada a mano: clara, cercana y rigurosa.** El cómic es el protagonista; el diseño solo le da sitio.

1. **Una idea por pantalla.** Se entiende sin saber medicina.
2. **Rigor.** Cifras exactas y su límite a la vista.
3. **Hecho a mano.** La única textura es la acuarela de las láminas. Todo lo demás es limpio y plano.

## 2. Símbolo y logotipo

Un bocadillo de cómic con un receptor en Y dentro: el **formato** (cómic) y la **terapia** (CAR, el receptor que se añade a la célula T). Las dos bolas ámbar son los extremos que reconocen el CD19.

| Archivo | Uso |
|---|---|
| `logo/simbolo` | Icono, esquina de diapositiva |
| `logo/logotipo` | Portada y cierre, sobre fondo claro |
| `logo/logotipo-blanco` | Sobre azul o tinta |

Margen libre alrededor: la mitad del alto del símbolo. Tamaño mínimo: 24 px de alto. No girar, deformar, recolorear, añadir sombra ni ponerlo sobre una lámina.

## 3. Color

| Nombre | Hex | Para qué |
|---|---|---|
| Azul cómic | `#1f6f84` | Color principal. Siempre representa al cómic |
| Ámbar receptor | `#f0a62d` | Acento: símbolo y un único detalle por pantalla. Nunca texto |
| Tinta | `#12212a` | Titulares y texto |
| Pizarra | `#4b5b64` | Texto secundario |
| Gris audio | `#8d9ca4` | Representa al audio en gráficas |
| Línea | `#dfe5e8` | Bordes y ejes |
| Niebla | `#f4f6f7` | Fondo de apoyo |
| Blanco | `#ffffff` | Fondo por defecto |

Cada bloque tiene un fondo (lavado) y un color profundo para su etiqueta e iconos:

| Bloque | Lavado | Profundo |
|---|---|---|
| Cómic | `#e2f1f5` | `#1f6f84` |
| Audio | `#f6eedf` | `#8a5a0f` |
| Experimento | `#e0f1e9` | `#25664c` |
| Resultados | `#fbe6e2` | `#9f3c31` |
| Proceso | `#eef0d9` | `#59661f` |

**En gráficas:** cómic en azul, grueso; audio en gris, fino. El gris audio es solo para marcas: las cifras y textos del audio van en Pizarra, por contraste. Ejes desde cero, valor escrito junto al dato, sin 3D ni tartas. Solo tema claro.

## 4. Tipografía

Open Sauce Sans, y ninguna otra. 800 en titulares y cifras grandes (tracking -3 %), 600 en subtítulos y etiquetas, 400 en texto. Alineado a la izquierda. En PowerPoint cada peso es una familia: «Open Sauce Sans», «Open Sauce Sans SemiBold» y «Open Sauce Sans ExtraBold» (sin activar negrita). La fuente no tiene ≈ → ✓ ↑: escríbelo con palabras o usa un icono. Frases en mayúscula inicial, nunca etiquetas en MAYÚSCULAS.

## 5. Imagen

Láminas siempre con su proporción, enteras o recortadas a una viñeta completa, sin marcos ni sombras. Personajes: siempre los mismos, con su nombre. Sin fotos de banco, sin iconos de stock recargados y **sin imágenes generadas por IA** (el trabajo presume de estar hecho a mano).

## 6. Voz

Frases cortas, verbos simples, sin exclamaciones ni «descubre». Cada término técnico se explica la primera vez. Castellano. El titular dice la conclusión («El cómic se recuerda mejor»), no el tema («Resultados»).

Mensaje que manda: **gana el cómic**, porque se recuerda mejor y se valora como más claro. Sin exagerar: justo después se aprende casi lo mismo y la muestra es pequeña. No digas «demuestra» ni «significativo».

No incluir tutora ni agradecimientos, ni datos personales de la familia o de pacientes, salvo que la autora lo pida.
