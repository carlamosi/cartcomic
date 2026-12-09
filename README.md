# Cómic o audio · CAR-T

Web del Treball de Recerca «¿Se entiende mejor en cómic o en audio?» de Cloe Monté Sihuro (se abre desde un código QR, pensada para móvil). Sitio estático, sin build ni dependencias. URL final: **https://cartcomic.vercel.app**

## Publicar (una sola vez)
1. Crea un repositorio vacío en GitHub llamado `cartcomic` y, dentro de esta carpeta:
   ```
   git init && git add . && git commit -m "Primera versión" && git branch -M main
   git remote add origin https://github.com/TU-USUARIO/cartcomic.git && git push -u origin main
   ```
2. En vercel.com → *Add New → Project* → importa `cartcomic`. **Project Name: `cartcomic`**. Framework: *Other*. No toques nada más (`vercel.json` ya fija la carpeta `public`). → *Deploy*.
3. Desde ahora, cada `git push` a `main` se despliega solo. Agrupa varios cambios en un solo push.

## Enlaces cortos
`/comic`

## Local
`npm run dev` (http://localhost:3000) · `npm run check` revisa que todas las rutas existen antes de hacer push

## Vídeo
MP4 H.264 1080p, ideal por debajo de 20 MB (GitHub rechaza más de 100 MB). Si pesa más, YouTube «no listado» incrustado.
