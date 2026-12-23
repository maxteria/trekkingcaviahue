# Fichas de excursiones

Cada excursión tiene dos archivos con el mismo nombre: `src/content/excursiones/es/` y `en/`. Los campos y sus reglas están en `src/content.config.ts`. La página se arma en `src/components/pages/ExcursionPage.astro`.

## Orden de la página

1. Nota de Josefina (`story.note`) y video (`story.video`)
2. Resumen (`summary`), que también se usa en el catálogo
3. «Cómo es el día», por etapas (`story.day`)
4. Texto principal, debajo de la cabecera del archivo
5. Historia del lugar (`story.place`)
6. Momentos con foto (`story.moments`)
7. Para quién es y para quién no (`story.idealFor`, `story.notFor`, `story.alternative`)
8. Bloque de [geoturismo](geoturismo.md), si la excursión está en esa página y la página está publicada
9. Qué incluye, qué llevar, opiniones y galería

Los bloques de `story` son opcionales: el que falta no se muestra. Riscos Bayos y el cráter del Copahue sirven de ejemplo.

## Agregar el video

Subirlo a YouTube en vertical y sumar esto en los dos archivos, dentro de `story`. El código es lo que va después de `v=` o de `/shorts/` en la dirección:

```yaml
  video:
    youtube: "CODIGO"
    title: "Josefina cuenta cómo es subir al cráter"
```

## Excursiones sugeridas

«También te puede gustar» se elige solo, con `relatedTo` en `src/data/excursions.ts`: primero las de la misma temporada, después las de dificultad más parecida.

## Al escribir

- Habla Josefina, en primera persona y simple.
- Cada idea se dice una sola vez en la página.
- Los datos y las historias los confirma ella.
