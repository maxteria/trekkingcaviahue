# Cómo está hecho el sitio

Guía para retomar el proyecto sin contexto previo. Para instalar, editar excursiones y publicar, ver el [README](../README.md).

## Idea general

Es un sitio estático: Astro genera todas las páginas al compilar y Cloudflare las sirve. No hay base de datos, panel ni servidor propio. El objetivo de cada página es que la persona **consulte por WhatsApp**.

## Dónde va cada cosa

| Carpeta | Qué contiene | Regla |
| --- | --- | --- |
| `src/pages/` | Una ruta por archivo | Solo títulos, descripción, datos para buscadores y el componente de la página |
| `src/components/pages/` | El cuerpo de cada página | Lo comparten el español y el inglés, que llegan por `locale` |
| `src/components/` | Piezas reutilizables | Si un bloque se repite, se convierte en componente |
| `src/content/excursiones/` | Fichas en Markdown | Un archivo por idioma con el mismo nombre. Se validan en `content.config.ts` |
| `src/data/` | Textos, contacto, rutas, opiniones y datos para buscadores | Los textos no se escriben dentro de los componentes compartidos |
| `src/festive/` | Adorno de fiestas | Aislado del resto: ver [toque navideño](toque-navideno.md) |
| `src/styles/global.css` | Colores, tipografías y modo oscuro | Los colores se usan por su nombre (`brand`, `ink`, `cream`) para que el modo oscuro funcione |

### Archivos de `src/data/`

- `site.ts`: contacto, rutas en ambos idiomas (`ROUTES`) y `whatsappLink()`.
- `ui.ts`: textos de la interfaz. El inglés tiene que tener las mismas claves que el español; si falta una, `npm run check` falla.
- `about.ts`, `caviahue.ts`, `copahue.ts`: textos de esas páginas.
- `thanks.ts`: opiniones y descuentos de la [página «Gracias»](pagina-gracias.md).
- `geotourism.ts`: textos y fuentes de la [página de geoturismo](geoturismo.md), que hoy está fuera de producción.
- `excursions.ts`: consultas sobre las [fichas](fichas.md).
- `search-text.ts`: qué texto de cada excursión mira el buscador. Las palabras parecidas («nieve», «chicos») se agregan en `SYNONYMS`.
- `search.ts`: cómo se compara con lo que escribe la persona. Viaja al navegador, por eso no importa nada.
- `reviews.ts`: opiniones de TripAdvisor.
- `seo.ts`: datos estructurados para buscadores (JSON-LD).
- `llms.ts`: contenido de `/llms.txt` y `/llms-full.txt`, armado con las mismas fuentes que las páginas.

## Comportamientos con código propio

Cada componente incluye su propio script, sin librerías.

| Función | Archivo | Cómo se comporta |
| --- | --- | --- |
| Menú, tema e idioma | `Header.astro` | Enlaces a la vista desde 1024 px; por debajo, menú desplegable. El tema elegido se guarda en el navegador |
| Firma y confeti del logo | `LogoSignature.astro` | Al cargar la página y al pasar el mouse. La tipografía se descarga recién cuando hace falta |
| Volver arriba | `BackToTop.astro` | Aparece después de bajar más de una pantalla. En las fichas, en celular, se ubica sobre la barra «Consultar fecha» |
| Armá tu consulta | `InquiryForm.astro` e `InquirySheet.astro` | Arma el mensaje de WhatsApp; no guarda ni envía datos a otro lado |
| Filtros del catálogo | `FilterBar.astro` | Filtra en el navegador, sin recargar |
| Buscador del catálogo | `CatalogSearch.astro` (campo), `FilterBar.astro` (resultado) y `src/data/search.ts` (comparación) | Se suma a los filtros. No distingue tildes ni mayúsculas. Si no encuentra nada, ofrece WhatsApp con lo que se escribió. La búsqueda queda en la dirección (`?q=volcan`) y se puede compartir |
| Galería | `Gallery.astro` | Fotos ampliadas en las fichas |

## Reglas de contenido

- **No inventar datos ni opiniones.** Distancias, alturas, horarios y precios los confirma Josefina. `dataReviewed: false` indica que la ficha todavía no fue validada.
- **Las opiniones son textuales:** no se corrigen ni se traducen. Las estrellas de TripAdvisor no se marcan como dato estructurado.
- **El sitio habla como Josefina, en primera persona** («mandame», «seguime»), no como empresa. Las frases nuevas las lee ella antes de quedar como definitivas, y no se le atribuyen datos ni anécdotas que no contó. En los mensajes de WhatsApp habla el visitante.

## Buscadores

- Las direcciones de las páginas no se cambian. Si hay que hacerlo, se agrega la redirección en `public/_redirects`, que también conserva las del WordPress anterior.
- Una página nueva necesita versión en español y en inglés, título y descripción propios, y `alternatePath` apuntando a su par.
- `public/_headers` evita que Google indexe la dirección de prueba `workers.dev`.

## Agregar una página

1. Sumar la ruta en `ROUTES` (`src/data/site.ts`).
2. Crear los textos en `src/data/` y el cuerpo en `src/components/pages/`.
3. Crear los dos archivos de ruta, en `src/pages/` y `src/pages/en/`. `copahue.astro` sirve de ejemplo.
4. Enlazarla desde el menú (`Header.astro`) o el pie (`Footer.astro`).
5. Agregarla a `src/data/llms.ts`.

## Antes de publicar

1. `npm run check`, sin errores.
2. `npm run build`.
3. Mirar el cambio en celular y escritorio, en modo claro y oscuro, y en los dos idiomas.

Cada push a `main` publica solo. Los mensajes de commit van en inglés, con prefijo `feat:`, `fix:` o `chore:`.
