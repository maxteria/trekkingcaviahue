# Página de geoturismo

> **Fuera de producción desde el 23 de diciembre de 2026**, mientras se revisan los textos. En desarrollo (`npm run dev`) se ve completa, con todos sus enlaces.

## Publicarla o bajarla

1. En `src/data/geotourism.ts`, `PUBLISHED`: `true` la publica, `false` la baja. De ahí dependen la página, los enlaces, el bloque de las fichas, el sitemap y `llms.txt`.
2. En `public/_redirects`, las cuatro líneas de geoturismo: **se borran al publicarla**. Mientras está abajo mandan a Caviahue, con un 302 porque es temporal. Si quedan, la página publicada no se puede abrir.

Las rutas son `src/pages/[geotourism].astro` y `src/pages/en/[geotourism].astro`: son dinámicas solo para poder dejarlas fuera de la compilación.

## Qué es

`/geoturismo/` y `/en/geotourism/` cuentan cómo se formó Caviahue-Copahue y enlazan seis excursiones donde se ve. Se llega desde Caviahue, Copahue, el pie y las fichas; no está en el menú.

## Dónde se cambia

Todo está en `src/data/geotourism.ts`. Cada lugar de `places.items` apunta a una excursión: la foto sale de la portada de su ficha, y el mismo texto aparece en la ficha con `src/components/GeoNote.astro`. No hay que escribirlo dos veces.

## Reglas

- **Ningún dato geológico sin fuente.** Las fuentes están en `SOURCES` y se muestran en la página. Lo del Puente de Piedra sale de su ficha.
- **No poner fechas en discusión.** Las fuentes no coinciden, por ejemplo, en la edad de los Riscos Bayos.
- **No presentar a Josefina como geóloga** ni decir que la zona es geoparque de la UNESCO: es un proyecto, no un hecho.
- **Cerro Pirámide:** no se encontró una fuente sobre su origen. Por eso se lo presenta solo como mirador.

## Pendiente

- Que Josefina lea los textos y sume lo que ya cuenta cuando guía.
- Que los revise un geólogo.
