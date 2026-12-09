# Identidad de marca · «¿Se entiende mejor en cómic o en audio?»

Esta es la referencia única para diseñar la web. Si algo no está aquí, se decide con los principios de la sección 1 y después se añade a este documento. Origen visual: la lámina de marca del lienzo de diseño (Artifacts) y las 30 láminas del cómic.

## 1. Idea y principios

**Ciencia explicada a mano: clara, cercana y rigurosa.** El cómic es el protagonista; la web solo le da sitio.

1. **Claridad.** Una idea por pantalla. Se entiende sin saber medicina. Primero se explica, luego se prueba.
2. **Rigor.** Cifras exactas y sus límites a la vista. Nada promete más de lo que hay.
3. **Hecho a mano.** La única textura es la de las láminas. La web es limpia para que se vean.

Voz: tuteo suave, frases cortas, verbos simples, sentido común antes que jerga. Cada término técnico se explica en la misma frase la primera vez (por ejemplo, «linfocitos B, las células que fabrican los anticuerpos»). Sin signos de exclamación, sin «descubre», sin superlativos. Se dice «el cómic se recuerda más», no «el cómic es mucho mejor».

Dos reglas de contenido que no se negocian: no aparece la tutora ni agradecimientos, y se dice siempre que el cómic está hecho a mano, sin IA.

## 2. Color

Los tonos se midieron sobre las 30 láminas. Dominan el rosa salmón (un tercio de la imagen), el arena, el oliva, la menta y el azul pálido.

Cada tramo de la página tiene tres versiones de su color:

- **Tono**: el color real de la lámina. Se usa en ilustraciones, miniaturas y rellenos grandes, nunca para texto.
- **Lavado**: versión muy clara para fondos de sección y entrada activa del menú.
- **Profundo**: versión oscura para texto, iconos y datos sobre blanco o sobre su lavado.

| Tramo | Tono | Lavado | Profundo | Contraste profundo/lavado |
|---|---|---|---|---|
| Cómic | `#99cad7` | `#e2f1f5` | `#1f6f84` | 4,9 : 1 |
| Audio | `#e0c8a0` | `#f6eedf` | `#8a5a0f` | 5,1 : 1 |
| Experimento | `#9eccba` | `#e0f1e9` | `#25664c` | 5,8 : 1 |
| Resultados | `#e6a39a` | `#fbe6e2` | `#9f3c31` | 5,5 : 1 |
| Proceso | `#d0d4a3` | `#eef0d9` | `#59661f` | 5,4 : 1 |

Base:

| Nombre | Valor | Uso | Contraste sobre blanco |
|---|---|---|---|
| Tinta | `#12212a` | Texto y titulares | 16,4 : 1 |
| Pizarra | `#4b5b64` | Texto secundario | 7,0 : 1 |
| Línea | `#dfe5e8` | Bordes y separadores | |
| Blanco | `#ffffff` | Fondo de página | |
| Ámbar | `#f0a62d` | Relleno del audio (texto encima en tinta, 8,0 : 1) | |
| Ámbar texto | `#a2620c` | Ámbar cuando es letra pequeña | 4,9 : 1 |

**Reglas de uso**

- **Azul profundo es siempre el cómic y ámbar es siempre el audio**, también en gráficas, etiquetas y botones. Si aparecen juntos, es la comparación del estudio.
- Texto sobre fondo claro: tinta (cuerpo) o pizarra (secundario). El profundo solo para títulos de tramo, iconos y datos.
- Un tramo, un color. No se mezclan dos lavados en la misma pantalla salvo en la transición entre tramos.
- Nada de degradados, sombras de color ni transparencias decorativas.
- Los cinco colores de tramo también colorean los cinco bloques del visor del cómic (defensa, enfermedad, célula T y CAR, tratamiento, qué falta) en las miniaturas.
- **Modo oscuro:** fondo `#0f1a20`, texto `#eef3f5` (15,8 : 1), secundario `#9fb2bb` (8,0 : 1), línea `#24343c`. Los lavados pasan a ser su color profundo al 18 % de opacidad sobre el fondo. Texto e iconos de tramo usan el tono de la lámina. El azul de enlaces pasa a `#4fb0c8` (7,0 : 1) y el ámbar no cambia. Los contrastes del tono sobre oscuro no se han medido: comprobarlos al implementar.

## 3. Tipografía

**Open Sauce Sans**, tres pesos y nada más. Autoalojada en `public/assets/fonts/` (woff2, licencia OFL). La letra manuscrita se queda dentro de las láminas.

| Peso | Uso | Detalle |
|---|---|---|
| 800 | Titulares y cifras grandes | Tracking −4,5 % (−3,5 % en títulos de sección), interlínea 0,98 a 1,05 |
| 600 | Subtítulos, botones, menú, etiquetas | Sin mayúsculas forzadas |
| 400 | Texto corrido | Interlínea 1,6 |

Escala fluida (móvil a ordenador), con `clamp()`:

| Nivel | Tamaño |
|---|---|
| Portada | 44 a 112 px |
| Título de sección | 32 a 64 px |
| Subtítulo | 20 a 28 px |
| Texto | 18 px |
| Nota | 14 px (mínimo absoluto, 13 px solo en tablas de datos) |

Reglas: máximo 62 caracteres por línea en texto corrido. Alineado a la izquierda siempre, nunca justificado ni centrado en párrafos. Cifras con `font-variant-numeric: tabular-nums` en gráficas y comparativas. Sentido de frase normal en títulos (solo la primera en mayúscula). Nada de versalitas, nada de una palabra resaltada dentro de un titular.

## 4. Iconos

Familia propia, 26 iconos en tres grupos. Todos comparten la misma construcción:

- Cuadrícula de **24 px**, margen de seguridad de 3 px.
- **Trazo de 1,75 px**, extremos y uniones redondeados, sin relleno (excepción: reproducir).
- Un solo color: `currentColor`. Tinta por defecto; profundo del tramo en el menú y en el encabezado de cada tramo.
- Tamaños: 22 px en menú, 30 px en cuadrículas de conceptos, 18 px en línea con el texto, 44 px de zona táctil mínima (48 px en la barra inferior).
- Decorativos con `aria-hidden="true"`; los que son un botón llevan `aria-label`.
- Los que se repiten van en un único `<svg>` con `<symbol>` y se usan con `<use>`.

| Grupo | Iconos |
|---|---|
| Secciones | Cómic, Audio, Experimento, Resultados, Proceso, Conclusión |
| Ciencia | Defensa, Célula, Célula B, Diana CD19, Receptor CAR, ADN, Infusión, Vasos, Tejido, Pregunta |
| Interfaz | Anterior, Siguiente, Cerrar, Ampliar, Descargar, Enlace, Pausa, Duración, Personas, Reproducir |

Los trazados están en la lámina de marca del lienzo. Si se añade un icono nuevo, debe respetar esta construcción y entrar en este documento.

## 5. Menú

**Cinco entradas, en el mismo orden en que aparecen en la página:** Cómic · Audio · Experimento · Resultados · Proceso. La conclusión vive dentro de Resultados y no tiene entrada propia.

- Cada entrada lleva su icono de sección y su nombre. La entrada activa se rellena con el **lavado** de su tramo y el texto/icono pasa a su **profundo**. No hay subrayados ni barras de progreso.
- La activa se calcula con `IntersectionObserver` sobre cada tramo; al pulsar, desplazamiento suave al inicio del tramo, compensando la altura del menú.
- **Ordenador (más de 700 px):** barra superior fija, 60 px de alto, borde de 1 px en Línea, radio 16 px, marca «Cómic o audio» a la izquierda y las cinco entradas a la derecha con icono y nombre.
- **Móvil (700 px o menos):** barra inferior fija, cinco columnas iguales, icono encima y nombre debajo (11 px, 600), zona táctil de 48 px o más, con `padding-bottom: env(safe-area-inset-bottom)`. Arriba solo queda la marca.
- Foco visible con anillo de 2 px en el profundo del tramo. `aria-current="true"` en la activa. Con `prefers-reduced-motion` el desplazamiento no es suave.
- El visor del cómic a pantalla completa tapa el menú.

## 6. Recorrido de la página

Para alguien que llega desde el QR sin contexto: primero entiende la pregunta, luego lee, luego escucha y solo después ve cómo se comprobó.

| # | Tramo | Qué hace | Color |
|---|---|---|---|
| 1 | Portada | Una pregunta y una frase que sitúa. Nadie necesita saber medicina para empezar | Blanco |
| 2 | Tres ideas | Autoinmunidad, CAR-T y esclerosis sistémica, una línea cada una | Blanco |
| 3 | Cómic | Treinta láminas, de lo general a lo particular. Aquí se aprende | Cómic |
| 4 | Audio | El mismo contenido por otra vía: unos 7 minutos con una sola voz | Audio |
| 5 | Experimento | Cómo se comparó: 30 personas, dos grupos, tres momentos | Experimento |
| 6 | Resultados y conclusión | Los dos enseñan, el cómic se recuerda más, con sus límites | Resultados |
| 7 | Proceso | Detrás del cómic: timelapse, lápiz, tinta y acuarela, sin IA | Proceso |
| 8 | Cierre | Cloe Monté Sihuro · La Vall · Curso 2026-2027 | Blanco |

Cada tramo abre con un título que enuncia lo que se va a entender (una frase, no una etiqueta) y una línea de apoyo. Nunca más de una idea nueva por pantalla de móvil.

## 7. Componentes y forma

- **Radios:** 16 px en tarjetas grandes y barra de menú, 12 px en tarjetas pequeñas, 10 px en muestras, 99 px solo en botones y entrada activa del menú. Radio concéntrico: el interior es el exterior menos el padding.
- **Bordes:** 1 px en Línea. Sin sombras; la separación la da el borde y el espacio.
- **Espacio:** escala de 4 px (4, 8, 12, 16, 24, 32, 48, 72). Margen lateral `clamp(20px, 5vw, 72px)`. Entre tramos, `clamp(36px, 6vw, 72px)` arriba y abajo.
- **Botón principal:** fondo profundo del tramo, texto blanco, 600, altura de 48 px, radio 99 px. Secundario: borde en Línea, texto tinta.
- **Imágenes:** las láminas siempre con su proporción, sin recortar ni añadir marcos.
- **Gráficas:** barras sencillas, valor escrito al lado, cómic en azul profundo y audio en ámbar. Sin leyenda aparte si basta la etiqueta directa.

## 8. Movimiento

- Una animación de entrada como mucho, en la portada. Después, solo movimiento que responde a una acción: cambiar de lámina, abrir el visor, activar una entrada del menú.
- Duraciones de 150 a 250 ms, curva `cubic-bezier(.2, .8, .2, 1)`. Solo `transform` y `opacity`.
- Pulsación: el botón se reduce a `scale(.97)`. Sin efectos al pasar el ratón en tarjetas.
- `prefers-reduced-motion: reduce` desactiva todo lo anterior salvo el cambio de estado.

## 9. Accesibilidad (mínimos)

- Contraste de texto de 4,5 : 1 o más. Todas las combinaciones de este documento lo cumplen; una combinación nueva se mide antes de usarla.
- Zona táctil de 44 px o más. Foco visible en todo lo interactivo. Orden de tabulación igual al visual.
- Imágenes con `alt` que dicen lo que se ve y se aprende (las láminas usan su título de `fuente/laminas/titulos.tsv`).
- El audio tiene transcripción accesible en la misma página.
- `lang="es"`, un solo `h1`, jerarquía de títulos sin saltos.

## 10. Tokens (`:root` en `public/assets/css/styles.css`)

```css
:root {
  --tinta: #12212a;   --pizarra: #4b5b64;  --linea: #dfe5e8;  --fondo: #ffffff;
  --ambar: #f0a62d;   --ambar-texto: #a2620c;

  --comic-tono: #99cad7;        --comic-lavado: #e2f1f5;        --comic: #1f6f84;
  --audio-tono: #e0c8a0;        --audio-lavado: #f6eedf;        --audio: #8a5a0f;
  --experimento-tono: #9eccba;  --experimento-lavado: #e0f1e9;  --experimento: #25664c;
  --resultados-tono: #e6a39a;   --resultados-lavado: #fbe6e2;   --resultados: #9f3c31;
  --proceso-tono: #d0d4a3;      --proceso-lavado: #eef0d9;      --proceso: #59661f;

  --fuente: "Open Sauce Sans", system-ui, sans-serif;
  --px: clamp(20px, 5vw, 72px);
  --radio-g: 16px; --radio-m: 12px; --radio-p: 10px; --radio-pill: 99px;
  --ease: cubic-bezier(.2, .8, .2, 1);
}
@media (prefers-color-scheme: dark) {
  :root { --fondo: #0f1a20; --tinta: #eef3f5; --pizarra: #9fb2bb; --linea: #24343c; }
}
```

## 11. Qué no hacer

- No introducir colores, pesos de letra o iconos que no estén aquí.
- No usar el ámbar para nada que no sea el audio, ni el azul para nada que no sea el cómic.
- No añadir adornos: degradados, sombras, cuadrículas de tarjetas idénticas, etiquetas en mayúsculas sobre los títulos, flechas al final de cada enlace.
- No dejar un dato sin su límite (p. ej. 30 participantes, grupo pequeño, no es una prueba clínica).
