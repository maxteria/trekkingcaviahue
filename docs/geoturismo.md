# Página de geoturismo

[`/geoturismo/`](https://trekkingcaviahue.ar/geoturismo/) y `/en/geotourism/` cuentan cómo se formó Caviahue-Copahue y enlazan seis excursiones donde se ve. Se llega desde Caviahue, Copahue, el pie y las fichas; no está en el menú.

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
