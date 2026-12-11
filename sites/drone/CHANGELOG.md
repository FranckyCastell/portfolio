# Changelog

## [11-12-2026] Portada nueva: del kayak a los 120 m

**Qué cambió:**
- **`Portada.astro`** se reescribe sin foto de fondo. Ahora es un perfil de costa visto de lado con dos cotas: el mar a 0 m, con un kayak, y una línea discontinua a 120 m («altura máxima en la UE»).
- **Animación (anime.js)**: el dron despega del kayak y sube hasta los 120 m. La escala de altitud (marcas cada 10 m) y el campo de visión de la cámara crecen con él. «Crecí a ras de agua» sale del agua y «Ahora vuelo a 120 metros» cuelga del techo.
- **Decorado**: acantilado de marès con cueva y pinos, y tres capas de olas en bucle.
- **Capturas**: en pantallas de 1200 × 800 o más pasan las 5 primeras fotos del cuaderno.
- **Comportamiento**: cualquier gesto acelera la intro ×3,5, los bucles se paran fuera de pantalla y al hacer scroll el dron sale por arriba.
- **Accesibilidad**: en el `<h1>` las dos líneas van en orden de lectura («Crecí a ras de agua. Ahora vuelo a 120 metros.»), aunque en pantalla la segunda quede arriba.
- **Maquetación**: la escena se alinea con el marco de 1600 px. El texto bajo el agua va en el flujo normal, así que en móviles bajos la portada crece en vez de cortarse.
- **Sin animación**: con movimiento reducido o sin JS se ve el estado final.
- **Foto destacada**: ya no sale en la portada. `getPortada()` solo da la imagen de Open Graph, y `Portada` recibe `vuelos` en vez de un vuelo.
- **Textos y colores**: se añaden `portada.cota`, `portada.captura` y el color `pino` #1f4236. Se quitan los estados del HUD que ya no se usan (`listo`, `despegando`, `camara`, `enRuta`, `vs`).

**Por qué:** Al propietario no le gustaba la portada con una foto suya inclinada en 3D y pidió algo más original. La nueva escena cuenta el titular, del kayak en Menorca al techo legal del dron, sin depender de ninguna foto.

---

## [11-12-2026] Fotos reales en el cuaderno

**Qué cambió:**
- **Fotos**: se retiran las 9 ilustraciones de ejemplo y `scripts/placeholders.mjs`. Entran 8 fotos reales de octubre a diciembre de 2026:
  - Mummelsee (Selva Negra), que pasa a ser la portada.
  - Pantà de Sau.
  - 2 de Brujas.
  - 4 de Gante: Korenmarkt, Belfort, el mosaico «Dicht en Toonkunst» y Sint-Baafsplein.
- **Descartadas**: de 11 fotos se descartan 3 duplicados de encuadre. Los 2 vídeos no se usan por ahora.
- **Exportación**: a 2800 px, sin EXIF/XMP. Retoque suave de contraste y color solo en las dos de Gante que no venían editadas de Lightroom.
- **Esquema**: `altura` y `camara` pasan a ser opcionales (Lightroom borra la telemetría DJI) y se añade `orden` para curar el cuaderno. `Cuaderno`, `Visor`, `Telemetria` y `Portada` muestran «—» si falta el dato.
- **Ruta**: se encuadra en la zona de los vuelos (Mercator, tierra a 1:50M con fronteras) y agrupa en una parada las fotos a menos de 3 km. Nombres de parada sobre el mapa y número de fotos en la lista.

**Por qué:** El propietario ha pasado sus fotos y ha pedido elegir, ordenar y editar. La telemetría solo se publica si viene en el propio archivo: lo que no se puede leer no se inventa. En Brujas no hay GPS en esas fotos para saber qué iglesia es cada torre, así que se nombra la ciudad.

---

## [11-12-2026] Fuera la sección de encargos

**Qué cambió:** Se elimina `Encargos.astro`, es decir, los tres servicios con dibujos y la «Checklist de un encargo». También desaparecen el enlace «Encargos» del menú y los textos `encargos` y `nav.encargos` de los tres idiomas. «Quién vuela» pasa a ir justo después de la ruta, con aire arriba. El formulario de contacto conserva los motivos (negocio, sesión, copia u otro).

**Por qué:** Lo ha pedido el propietario: prefiere que la web enseñe las fotos y su historia sin una sección de servicios.

---

## [11-12-2026] Dominio mydrone.francastell.com

**Qué cambió:** El Custom Domain de `wrangler.toml` y el `site` de `astro.config.mjs` pasan de `drone.francastell.com` a `mydrone.francastell.com`. Cambia también en canonical, hreflang, sitemap, Open Graph, docs y diagrama. El Worker sigue llamándose `drone`. El dominio antiguo se retira de Cloudflare tras comprobar que el nuevo responde.

**Por qué:** Lo ha pedido el propietario. El dominio antiguo tenía menos de un día y estaba en `noindex`, así que no deja enlaces rotos en buscadores.

---

## [11-12-2026] Rediseño: la web como un vuelo, animada con anime.js

**Qué cambió:**
- **Concepto**: la página cuenta un vuelo de principio a fin:
  - **Despegue (`Portada`)**: la foto empieza como un plano inclinado en 3D, con cielo y bruma. El dron sube (ALT 0 → altura real, V/S), la cámara baja de 0° a −90° con su escala de gimbal y el horizonte artificial sale del encuadre. Al final hay un disparo con destello. Cualquier gesto acelera la intro.
  - **Capturas (`Cuaderno`)**: cada foto entra con el encuadre cerrándose, se aleja, cuenta la altitud y destella. HUD al pasar el ratón por encima.
  - **Ruta (`Ruta`, sustituye a `Mapa`)**: mapa fijo durante el scroll, con la ruta prevista discontinua y la volada dibujándose (`createDrawable`). El dron sigue la ruta (`createMotionPath`), y un panel muestra el tramo y los km en línea recta calculados con d3-geo.
  - **Encargos**: dibujos vistos desde arriba que se trazan solos y una checklist que se marca paso a paso.
  - **Quién vuela**: Menorca con su costa real, de OpenStreetMap (relación 6076061, simplificada a 1.250 puntos por `scripts/menorca.mjs`). La costa se dibuja, el agua poco profunda se extiende y aparecen Ciutadella, Maó y la flecha a Barcelona (208 km, calculados).
  - **Aterrizaje (`Contacto`)**: el dron baja a la plataforma H y para las hélices.
  - **`Telemetria`**: sustituye al altímetro lateral; es un indicador fijo con la telemetría de la foto en pantalla, solo en el cuaderno.
- **Identidad**:
  - Paleta: abismo / cal, con los acentos cala, baliza y marès.
  - Tipografías: Big Shoulders (titulares), B612 y B612 Mono (texto y telemetría) y Newsreader (lugares). Salen Archivo y Martian Mono.
  - La cabecera es fija y cambia de color con `data-tema`.
- **Datos**: campo `camara` (inclinación del gimbal) en los vuelos; estados del HUD y textos de la ruta en los tres idiomas.
- **Accesibilidad**: con `prefers-reduced-motion` o sin JavaScript se ve todo en su estado final (comprobado con Playwright). El HUD es `aria-hidden`.
- **Peso**: ≈36 KB de JS comprimido en total, incluido anime.js.

**Por qué:** El propietario veía el diseño anterior poco creativo para una web de drones y pidió algo con animación. Cada animación representa un momento real de un vuelo y usa datos reales (altura, ángulo de cámara, coordenadas, distancias), así que no hay efectos sin significado.

---

## [11-12-2026] Tres idiomas, historia de Menorca y despliegue en drone.francastell.com

**Qué cambió:**
- **Monorepo**: la web pasa de `~/personal/drone` a `sites/drone` del monorepo `portfolio`, como workspace `@francastell/drone`.
- **Idiomas**: castellano en `/`, catalán en `/ca/` e inglés en `/en/`. Usa Astro i18n y `build.format: 'preserve'`, y genera un 404 por idioma. Todos los textos están en `src/i18n/textos.ts`. Cada componente recibe `idioma`. La página completa está en `components/Inicio.astro`.
- **Esquema de vuelos**: `pais` pasa a código ISO, traducido con `Intl.DisplayNames`. `descripcion` pasa a `{es, ca, en}`. Se añade `ejemplo`, que muestra un aviso en el cuaderno.
- **Textos**:
  - Nuevo titular: «Crecí a ras de agua. Ahora vuelo a 120 metros.»
  - Bio sobre Menorca, el kayak y las cuevas (borrador).
  - Servicios reorientados a encargos: negocios, particulares y copias o licencias. Se añade «Cómo funciona un encargo».
  - Motivos del formulario: `negocio`, `sesion`, `copia` y `otro`.
  - El contacto aterriza «a ras de agua».
- **Contacto**:
  - Correo `hola@francastell.com`, que ya existe en Email Routing.
  - Instagram oculto hasta que haya cuenta.
- **SEO**:
  - `hreflang`, `og:locale` por idioma, `sitemap.xml` y `robots.txt`.
  - `indexar = false` (`noindex`) mientras haya ilustraciones de ejemplo.
- **Cloudflare**:
  - `wrangler.toml` con Worker `drone`, solo Static Assets, `not_found_handling = "404-page"`, `workers_dev = false` y Custom Domain `drone.francastell.com`.
  - `public/_headers` con cabeceras de seguridad y caché inmutable para `/_astro/*`.
- **Docs**: README, AGENTS y diagrama actualizados.

**Por qué:** El propietario quiere ganar dinero con encargos en Menorca y Barcelona, y pidió la web en tres idiomas para clientes locales y turistas. Un Worker propio evita que un fallo afecte a `portfolio` o `aiops-landing`. El `noindex` evita que Google indexe ilustraciones y una bio todavía sin revisar.

---

## [10-12-2026] Documentación del proyecto y datos de origen del autor

**Qué cambió:** Añadidos `README.md` (puesta en marcha, configuración, cómo añadir un vuelo, estructura del proyecto y publicación), `AGENTS.md` (contexto, stack, contratos entre componentes y convenciones para agentes de IA) y `docs/arquitectura.svg` + `docs/arquitectura.png` (diagrama de build y publicación). En `src/config.ts`, la bio y la meta descripción indican que el autor es menorquín y vive en Barcelona. `engines.node >=22.23.4` en `package.json`, que es el requisito de Astro 7.5.

**Por qué:** Dejar el proyecto documentado para el propietario y para cualquier agente que trabaje en él. Se ha comprobado que el build elimina el EXIF/GPS de las fotos en `src/`, y por eso los documentos prohíben poner fotos en `public/`. La procedencia del autor sale de lo que él mismo ha contado.

---

## [10-12-2026] Primera versión de la web "Cota 120"

**Qué cambió:** Proyecto Astro 7.5 + Tailwind 4.3 (vía `@tailwindcss/vite`) creado desde cero. Una sola página (`src/pages/index.astro`) con portada, cuaderno de vuelo (galería con visor `<dialog>`), mapa de vuelos, encargos, "Quién vuela" y contacto; más `404.astro`. Los vuelos son una colección de contenido (`src/content.config.ts`): un `.yaml` por foto en `src/content/vuelos/` con lugar, fecha, coordenadas y altura. Altímetro fijo (`Altimetro.astro`) que muestra la altura y la posición de la foto que está en pantalla. El mapa se genera en build con `d3-geo` + `world-atlas` (SVG estático, sin JS de mapas). El formulario envía a un servicio externo si `contacto.formEndpoint` está configurado en `src/config.ts`; si no, prepara un `mailto:`. Las 9 fotos son ilustraciones de ejemplo generadas con `scripts/placeholders.mjs` (sharp).

**Por qué:** Web profesional para fotografía aérea con un DJI Lito 1, pensada para que la gente que vea las fotos pueda pedir copias, licencias o sesiones. La identidad sale del mundo del dron: paleta de carta aeronáutica VFR (magenta sobre papel frío), toponimia en cursiva serif y telemetría monoespaciada. El nombre viene de los 120 m de altura máxima de la categoría abierta en la UE. Las coordenadas se redondean al minuto para no publicar el punto exacto de despegue.

---
