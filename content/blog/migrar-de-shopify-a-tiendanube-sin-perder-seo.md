Puedes migrar de Shopify a Tiendanube y conservar tu posicionamiento si haces tres cosas: mantienes tu dominio, rediriges cada URL vieja a su equivalente nueva y pasas tus títulos y descripciones antes de apagar la tienda anterior. Lo que tira el tráfico casi nunca es la plataforma. Es una migración hecha con prisa, sin un mapa de URLs.

Esta es la ruta que recomendamos, en el orden en que conviene hacerla.

## ¿Se pierde el SEO al cambiar de plataforma?

No tiene por qué. Google documenta que [las redirecciones permanentes no afectan negativamente a tu PageRank](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=es), es decir, la autoridad que ganaste con enlaces se transfiere a las páginas nuevas.

Lo que sí debes esperar es movimiento. Google advierte que las posiciones pueden fluctuar mientras vuelve a rastrear el sitio, y que en uno mediano el cambio puede tardar varias semanas. Tiendanube, por su parte, habla de [una baja temporal de entre 5% y 15% durante dos a cuatro semanas](https://www.tiendanube.com/mx/evolucion/seo) en algunos casos. Tómalo como referencia del proveedor, no como garantía.

La conclusión práctica: no migres en vísperas de Hot Sale o Buen Fin. Elige un mes tranquilo y deja al menos dos meses de margen antes de tu siguiente temporada fuerte.

## Paso 1. Haz el inventario antes de tocar nada

Mientras tu tienda de Shopify sigue viva, guarda esto:

- **Todas tus URLs.** Empieza por el sitemap y compleméntalo con las páginas que reciben visitas en Search Console y en Google Analytics. El sitemap solo no basta: puede haber páginas viejas que todavía reciben enlaces.
- **Títulos SEO, meta descripciones y textos ALT** de productos, colecciones y páginas.
- **Catálogo completo**, con variantes, SKU, inventario y fotos en buena resolución.
- **Clientes y pedidos.** Las contraseñas no se exportan, así que tus clientes tendrán que crear una nueva. Avísales antes, no después.
- **Una foto de tu tráfico actual:** clics, impresiones y las 50 páginas que más venden. Sin esa línea base no sabrás si algo salió mal.

## Paso 2. Arma el mapa de redirecciones

Aquí se gana o se pierde la migración. Shopify usa rutas fijas como `/products/`, `/collections/`, `/pages/` y `/blogs/`. Al cambiar de plataforma, casi todas tus direcciones cambian.

Haz una hoja con dos columnas: URL vieja y URL nueva. Por ejemplo:

| URL en Shopify | URL en Tiendanube |
| --- | --- |
| /products/vestido-lino-azul | /productos/vestido-lino-azul |
| /collections/vestidos | /vestidos |
| /pages/guia-de-tallas | /guia-de-tallas |

Las direcciones nuevas son un ejemplo. Copia las reales desde tu tienda ya montada, no las adivines.

Dos reglas para llenarla:

1. **Cada página va a su equivalente.** El vestido azul lleva al vestido azul. Si ya no lo vendes, llévalo a la categoría más cercana.
2. **No mandes todo al inicio.** Es el atajo más común y el más caro. Google puede tratar esas redirecciones como [un error soft 404](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=es), y tu cliente llega a una página que no buscaba.

¿Tienes miles de productos? Empieza por los que reciben tráfico y ventas, pero no te quedes ahí.

## Paso 3. Monta la tienda nueva sin cambiarlo todo a la vez

Es tentador aprovechar la mudanza para rediseñar, renombrar categorías y reescribir textos. Resiste un poco. Google señala que conservar la arquitectura facilita el traspaso, y que [rediseñar el contenido y cambiar la estructura al mismo tiempo](https://support.google.com/webmasters/answer/9370220?hl=es) puede provocar una baja de tráfico.

Migra primero, estabiliza y después optimiza. Si cambias todo junto y el tráfico cae, no vas a saber cuál cambio fue.

Antes de salir en vivo, revisa que la tienda nueva tenga:

- Los títulos y descripciones que guardaste en el paso 1.
- Pagos y envíos probados con una compra real, desde el celular.
- Google Analytics 4, Tag Manager y el pixel de Meta registrando la compra con su valor correcto.

## Paso 4. Carga las redirecciones 301

En Tiendanube están en **Configuración > Redireccionamientos 301**. Se captura la URL nueva y la vieja, [sin el dominio y empezando con una diagonal](https://ayuda.tiendanube.com/es_MX/123373-redireccionamiento-301/que-es-el-redireccionamiento--y-como-lo-uso).

Un detalle que se olvida: cuando tu dominio apunta a Tiendanube, las redirecciones que tenías en Shopify dejan de funcionar. Si ya habías migrado o renombrado productos antes, esas redirecciones antiguas también van en tu mapa.

## Paso 5. El día del cambio

Hazlo un día de pocas ventas, temprano y con tu equipo disponible. En este orden:

1. Congela cambios de catálogo y precios en la tienda vieja.
2. Actualiza inventario en la nueva.
3. Apunta el dominio a Tiendanube y confirma que el candado de seguridad (SSL) esté activo.
4. Prueba 20 URLs viejas de las más visitadas. Todas deben llegar a su página equivalente.
5. Haz una compra completa.
6. Envía el sitemap nuevo en Search Console.
7. Revisa los enlaces de tus anuncios, tu catálogo de Meta y Merchant Center. Deben apuntar a las URLs nuevas.

Ojo con un consejo que se repite mucho: si conservas tu dominio, **no uses la herramienta Cambio de dirección** de Search Console. [Google indica](https://support.google.com/webmasters/answer/9370220?hl=es) que es para mudanzas de un dominio a otro. En tu caso bastan las redirecciones y el sitemap.

## Paso 6. Vigila las primeras seis semanas

Revisa Search Console cada semana y compara contra tu línea base. Busca tres señales: páginas con error 404, productos importantes que desaparecen de los resultados y caídas concentradas en una sola categoría. Esa última suele ser una redirección faltante, y se corrige en minutos.

Y no borres las redirecciones cuando todo se vea bien. Google recomienda conservarlas [un año como mínimo](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=es).

## Cuándo no te conviene migrar

Si tu tienda vende bien, tus costos están bajo control y tu problema es que llega poca gente, cambiar de plataforma no lo va a resolver. Primero arregla la adquisición.

Migrar tiene sentido cuando los costos de la plataforma y sus aplicaciones se comen tu margen, cuando dependes de un desarrollador para cada cambio o cuando tu operación ya no cabe en lo que tienes.

## Preguntas frecuentes

### ¿Cuánto tarda una migración?

Depende del tamaño del catálogo y de las integraciones. En btiq digital una migración toma en promedio de cuatro a seis semanas.

### ¿Mi tienda deja de vender durante el cambio?

No debería. La tienda nueva se construye en paralelo y la vieja sigue activa hasta que el dominio cambia.

### ¿Puedo cancelar Shopify el mismo día?

Mejor espera. Conserva el acceso hasta confirmar que pedidos, clientes y reportes quedaron a salvo.

## Antes de mover un solo producto

En btiq digital somos [Partner Oficial de Tiendanube en México](/servicios/ecommerce). Revisamos tu tienda actual, te decimos qué está en riesgo y si de verdad te conviene migrar. Hablas con los dueños, sin intermediarios.
