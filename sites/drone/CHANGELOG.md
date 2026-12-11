# Changelog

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
