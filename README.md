# The Cookie Lab · rediseño (demo)

Cliente: The Cookie Lab S.L. (thecookielab.es). Concepto de rediseño de Falkoner Studios.
Estado: demo para enseñar al cliente. Publicada en GitHub Pages: https://kyxot.github.io/cookie-lab/

## Qué hay
- `index.html`: home (hero con cookie que se parte al hacer scroll, horno, carta horizontal, Arma tu caja, Navidad, bakery, tiendas con mapa real de Madrid, franquicias, Instagram).
- `franquicias.html`: captación de franquiciados con formulario (solo front-end, no envía nada).
- `assets/js/data.js`: carta, precios, horarios y tiendas (contenido real de la web actual; coordenadas de OpenStreetMap).
- `assets/js/main.js`: animaciones (GSAP + ScrollTrigger + Lenis por CDN), cursor galleta, carrito local, constructor de cajas, mapa (Leaflet + teselas de OpenStreetMap).
- `assets/js/gate.js`: aviso de demo arriba (se cierra con la X) y pantalla de contraseña.

## Contraseña
La contraseña no está en el repositorio: está en el archivo local `.demo-password` (ignorado por git).
En el código solo se guarda su hash SHA-256 con sal. Para cambiarla:

```
node -e "console.log(require('crypto').createHash('sha256').update('tcl-demo-2026:'+'NUEVA-CONTRASEÑA').digest('hex'))"
```

y pega el resultado en `HASH` dentro de `assets/js/gate.js`.

Importante: GitHub Pages es estático, así que es una barrera en el navegador. Frena visitas casuales,
pero el código y las imágenes del repositorio son públicos. Para una protección real habría que servirlo
detrás de un servidor con autenticación (por ejemplo un Worker de Cloudflare, como la web del estudio).

## Ejecutar en local
```
python3 dev-server.py
```
y abrir http://127.0.0.1:5180 (servidor sin caché).

## Pendiente de confirmar con el cliente
- Precio de la caja de 6 (21,90 € es orientativo; 4 = 14,90 € y 12 = 39,90 € salen del rango de la web).
- Cifras de franquicia (inversión, m², canon) y proceso de apertura.
- Fotografía nueva en alta resolución (las actuales son de 2020).
- Integración real del pago (hoy el botón lleva a la tienda WooCommerce actual).
