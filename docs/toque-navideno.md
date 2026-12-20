# Toque navideño

Adorno de fiestas que se prende y se apaga solo, todos los años: del **8 de diciembre al 6 de enero, ambos días incluidos**. El 7 de enero el sitio vuelve a su aspecto normal sin publicar nada.

Todo vive en `src/festive/`.

## Qué se ve

| Elemento | Dónde | Archivo |
| --- | --- | --- |
| Gorrito | Logo del encabezado, en todas las páginas | `FestiveHat.astro` |
| Confeti rojo, verde y dorado, con el saludo «Felices fiestas, Jose & Max» | Logo, al cargar cada página y al pasar el mouse | `src/components/LogoSignature.astro`, con los valores de `config.ts` |
| Guirnalda de lado a lado | Foto principal de la portada | `FestiveLights.astro` (`variant="garland"`) |
| Lucecitas chicas | Etiquetas sobre los títulos, catálogo y foto de cada ficha | `FestiveLights.astro` |

El dibujo de las luces es `lights.svg`. Está hecho para repetirse sin que se note la unión.

## Cómo funciona

1. `FestiveSwitch.astro` va en el `<head>` de `BaseLayout`. Compara la fecha del dispositivo con la de `config.ts` y, si corresponde, agrega la clase `festive` a `<html>`.
2. Los adornos están siempre en el HTML, pero ocultos. Sus estilos los muestran solo cuando existe `html.festive`.
3. `LogoSignature.astro` mira esa misma clase para elegir colores, duración y saludo.

La fecha se revisa en el navegador porque el sitio es estático: si se revisara al compilar, el adorno quedaría fijo hasta la próxima publicación.

## Probarlo en cualquier época

Agregá el parámetro a cualquier dirección, en local o en producción:

- `?fiestas=1` lo prende.
- `?fiestas=0` lo apaga.

Vale solo para esa carga de página.

## Cambios comunes

| Quiero… | Hago… |
| --- | --- |
| Cambiar las fechas | Editar `from` y `to` en `config.ts` |
| Cambiar el saludo, los colores o la duración | Editar `config.ts` |
| Sumar luces junto a un texto | `<FestiveLights />` |
| Colgar una guirnalda arriba de un bloque | `<FestiveLights variant="garland" />` dentro de un elemento con `position: relative` |
| Que una etiqueta nueva tenga luces | Usar `<Eyebrow>Texto</Eyebrow>`, que ya las incluye |

Si cambiás `className` en `config.ts`, cambiá también `html.festive` en los estilos de la carpeta y de `LogoSignature.astro`.

## Criterios

- Que sea discreto: una sola tira de luces por sección, sin tapar botones ni textos.
- Sin nieve cayendo: en esa época es verano en Caviahue y las salidas son de trekking.
- Los adornos llevan `aria-hidden` y no se pueden tocar. Con «reducir movimiento» activado, las luces quedan quietas y no hay confeti.

## Sacarlo del todo

1. Borrar `src/festive/`.
2. Quitar `FestiveSwitch` de `BaseLayout.astro`, `FestiveHat` de `Header.astro` y `FestiveLights` de `Eyebrow.astro`, `HomePage.astro`, `CatalogPage.astro` y `ExcursionPage.astro`.
3. En `LogoSignature.astro`, dejar solo los valores de todo el año.

`npm run check` avisa si quedó algún uso suelto.
