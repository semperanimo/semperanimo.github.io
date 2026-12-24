# semperanimo.github.io

Página con todas las apps de Semper Animo Studios: el enlace único para tus redes sociales.

## Publicarla (una sola vez)
1. En GitHub crea un repositorio nuevo llamado exactamente **semperanimo.github.io** (público).
2. Sube estos archivos a la raíz del repositorio.
3. Settings ▸ Pages ▸ Source: **Deploy from a branch**, rama **main**, carpeta **/ (root)**.
4. En 1-2 minutos queda en **https://semperanimo.github.io/**

Tus páginas de cada app (como /QueTienes/) siguen funcionando igual.

## Agregar una app nueva
1. Pon su ícono (256×256) en la carpeta `iconos/`.
2. Abre `apps.js`, copia un bloque `{ ... }` y cambia los datos.
3. Mientras no salga, usa `estado: "proximamente"`; al aprobarse, cámbialo a `"disponible"` y pega su enlace.

## Opcional
- `logo.png`: tu logo (fondo transparente o blanco, ~600 px de ancho) en la raíz; aparece arriba.
- `ESTUDIO.paginaDesarrollador` en `apps.js`: el enlace a tu página de desarrollador en la App Store.
- `ESTUDIO.redes`: tus perfiles de TikTok, Instagram, X y Facebook.

