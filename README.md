# trekkingcaviahue.ar

Sitio de excursiones guiadas de **Josefina Cabral** en Caviahue y Copahue, Neuquén.

Migración del sitio WordPress anterior: se conservó **solo el contenido y las imágenes**. El diseño, la estructura y el código son nuevos.

- Catálogo de excursiones con filtros por temporada, dificultad y duración.
- Sin precios publicados: cada salida se consulta por WhatsApp (`+54 9 2942 54-5621`) con mensaje precargado.
- Bilingüe español / inglés.
- Contenido editable como Markdown versionado en el repositorio.

## Documentación

- [Cómo está hecho el sitio](docs/arquitectura.md): estructura, reglas y cómo sumar páginas.
- [Toque navideño](docs/toque-navideno.md): adorno automático de fiestas, del 8 de diciembre al 6 de enero.

## Stack

| Pieza | Versión |
| --- | --- |
| Astro | 7.4.5 |
| Tailwind CSS | 4.3.4 (`@tailwindcss/vite`) |
| TypeScript | 5.9.3 |
| Fuentes | `@fontsource-variable/fraunces` + `@fontsource-variable/inter` (self-hosted) |

Sin framework de UI ni islas: los filtros y el lightbox son JavaScript nativo. Las imágenes se optimizan en build con `astro:assets`.

## Requisitos

- Node.js 22 LTS (o superior)
- npm

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # generar el sitio estático en dist/
npm run preview   # servir dist/ localmente
npm run check     # chequear tipos y errores de Astro/TS
```

## Estructura

```text
src/
├── assets/            # logo, foto principal e imágenes migradas del WordPress
├── components/        # piezas reutilizables
│   └── pages/         # cuerpo de cada página, compartido por ambos idiomas
├── content/
│   └── excursiones/   # fichas en Markdown: es/ y en/
├── data/              # textos, contacto, rutas, opiniones y datos para buscadores
├── festive/           # adorno automático de fiestas
├── layouts/           # BaseLayout: <head>, SEO, encabezado y pie
├── pages/             # rutas: español en la raíz, inglés en en/
├── styles/global.css  # colores, tipografía y modo oscuro
└── content.config.ts  # validación de las fichas
docs/                  # documentación
public/                # íconos, robots.txt, _redirects y _headers
```

El detalle de cada carpeta está en [docs/arquitectura.md](docs/arquitectura.md).

## Editar una excursión

Cada excursión vive en dos archivos, uno por idioma:

```text
src/content/excursiones/es/trekking-volcan-copahue.md
src/content/excursiones/en/trekking-volcan-copahue.md
```

### Frontmatter

```yaml
---
title: "Trekking al cráter del Volcán Copahue"
locale: es                      # es | en
summary: "Una línea que aparece en la tarjeta del catálogo."
season: [verano]                # verano | invierno (puede tener ambas)
difficulty: alta                # baja | media | alta
durationHours: 7                # número
distanceKm: 11                  # opcional
elevationGainM: 800             # opcional, desnivel positivo
maxAltitudeM: 2850              # opcional, altura máxima
includes:                       # qué incluye la salida
  - "Guía de montaña habilitada"
bring:                          # qué llevar
  - "2 litros de agua"
meetingPoint: "Te paso a buscar por tu hospedaje."
featured: true                  # aparece en la home
order: 1                        # orden dentro del catálogo
cover: ../../../assets/uploads/2021/11/trekking-volcan-copahue.jpg
coverAlt: "Trekking al cráter del Volcán Copahue"
gallery:
  - src: ../../../assets/uploads/2021/11/trekking-crater-volcan-copahue-01.jpeg
    alt: "Trekking al cráter del Volcán Copahue — Caviahue"
seo:
  title: "Trekking al cráter del Volcán Copahue con Josefina Cabral"
  description: "Ascendé al cráter activo a 2.850 msnm con guía habilitada."
dataReviewed: false             # true cuando Josefina validó los datos
---
```

Después del segundo `---` va el cuerpo en Markdown. Se permiten `##`, `###`, listas, negritas y enlaces.

> El schema está en `src/content.config.ts`. Si un campo obligatorio falta o un valor no es válido, el build falla con un mensaje indicando el archivo y la línea.

### Agregar una excursión nueva

1. Copiá una carpeta de imágenes a `src/assets/uploads/<año>/<mes>/`.
2. Creá el Markdown en `es/` y su traducción en `en/` con el **mismo nombre de archivo**: ese nombre es el slug de la URL (`/excursiones/<slug>/` y `/en/excursions/<slug>/`).
3. Referenciá las imágenes con ruta relativa desde el Markdown: `../../../assets/uploads/...`.
4. Completá `seo.title` y `seo.description`.
5. Corré `npm run dev` y verificá la ficha.

### Cambiar textos de interfaz

Los menús, botones, títulos de sección, mensajes de WhatsApp y textos de la home están en `src/data/ui.ts`, con una versión en español y otra en inglés. Los textos largos están en `about.ts`, `caviahue.ts` y `copahue.ts`, en la misma carpeta.

### Cambiar datos de contacto

En `src/data/site.ts`: WhatsApp, email e Instagram. El botón de WhatsApp arma el mensaje con `whatsappLink(mensaje)`.

## Idiomas

- Español en la raíz: `/`, `/excursiones/`, `/caviahue/`, `/copahue/`, `/sobre-josefina/`.
- Inglés bajo `/en/`: `/en/`, `/en/excursions/`, `/en/caviahue/`, `/en/copahue/`, `/en/about/`.
- `BaseLayout` genera `hreflang`, canonical, Open Graph y JSON-LD (`TravelAgency`, `TouristTrip`, `ItemList`).

## Imágenes

- Van en `src/assets/` (no en `public/`) para que Astro las optimice y genere `srcset`.
- El OG por defecto (`public/og-default.jpg`) y los iconos (`favicon.ico`, `favicon-96x96.png`, `favicon-192x192.png`, `favicon.png`, `apple-touch-icon.png`) ya están generados a partir del logo y de una foto del catálogo; si querés regenerarlos, usá `sharp` con el logo y una imagen 1200×630.
- Cada ficha genera su propia imagen Open Graph 1200×630 en build.

## Deploy en Cloudflare

El sitio corre como Worker con assets estáticos (`wrangler.json` declara `assets.directory = ./dist`).

- Producción: <https://trekkingcaviahue.ar>
- Dirección de prueba, fuera de Google: <https://trekkingcaviahue.maxteria.workers.dev>
- Proyecto: `trekkingcaviahue` en la cuenta `31be01834f1bc853a9597775ca53f86c`.
- Workers Builds está conectado al repo `maxteria/trekkingcaviahue`, rama `main`: cada push publica.
- Comando de deploy: `npx wrangler deploy`. El build (`npm run build`) lo corre wrangler desde `wrangler.json`.
- Node se fija con `.node-version` (`22`), así no depende de una variable del dashboard.

Deploy manual desde tu máquina:

```bash
npm run build && npx wrangler deploy
```

`public/_redirects` mantiene las URLs viejas de WordPress apuntando a las nuevas (`/inicio/`, `/josefina-cabral/`, `/contacto/`, `/wp-admin/*`, etc.), `public/robots.txt` declara el sitemap y `dist/404.html` se sirve con `not_found_handling: "404-page"`.
