# Página «Gracias»

Es la página que Josefina muestra al terminar una excursión: [`/gracias/`](https://trekkingcaviahue.ar/gracias/) y `/en/thanks/`. Tiene enlaces para dejar una opinión o sugerir mejoras, un botón para mandarle fotos, descuentos en locales amigos y un código QR que abre la misma página.

`/gracias/#qr` va directo al código, para mostrarlo en el celular.

## Dónde se cambia

Todo está en `src/data/thanks.ts`:

- **Un local nuevo:** sumar un elemento a `PARTNERS`, con nombre, descuento y descripción en ambos idiomas. `logo`, `conditions` (condiciones) y `link` (enlace con su texto, por ejemplo al menú) son opcionales. Los logos van en `src/assets/partners/`.
- **Otro sitio de opiniones:** sumarlo a `REVIEW_LINKS`. El de Google sale del perfil del negocio, en «Pedir opiniones».

El QR (`src/components/QrCode.astro`) se dibuja al compilar. **Si se imprime, la dirección `/gracias/` ya no se puede cambiar** sin dejar una redirección en `public/_redirects`.

## Reglas

- **El descuento no depende de opinar.** Google y TripAdvisor prohíben premiar opiniones, y también pedirlas solo a quienes quedaron contentos. Por eso son bloques separados y el cupón se ve siempre. «¿Algo para mejorar?» también lo ven todos, junto a los botones de opinión.
- **Las fotos se usan con permiso.** El mensaje de WhatsApp lo incluye y la persona puede borrarlo: si no está, no se publican.
- **No aparece en Google, en el menú ni en `llms.txt`:** lleva `noindex` y está excluida del mapa del sitio en `astro.config.mjs`. No es secreta: quien tenga el enlace la puede abrir.
- Los descuentos y sus condiciones los confirma cada local.
