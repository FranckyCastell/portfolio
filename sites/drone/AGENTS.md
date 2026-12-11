# AGENTS.md · sites/drone

Contexto para agentes que trabajen en `sites/drone`. Las reglas del monorepo están en el `AGENTS.md` de la raíz; este archivo añade lo específico de esta web.

## Qué es

- **Marca**: **Cota 120**, la web de fotografía aérea de Francesc Castell en `mydrone.francastell.com`.
- **Objetivo**: que quien vea las fotos escriba. No hay sección de servicios (el propietario la quitó): los motivos viven solo en el formulario de contacto (`negocio`, `sesion`, `copia`, `otro`).
- **Propietario**: es **de Menorca y vive en Barcelona**. Creció haciendo kayak por la costa y entrando en cuevas desde el agua. Vuela un **DJI Lito 1** (sensor CMOS de 1/2", hasta 48 MP, menos de 249 g, C0; datos de dji.com).
- **Idiomas**: castellano (`/`, por defecto), catalán (`/ca/`) e inglés británico (`/en/`). El código y los comentarios van en castellano.
- **Nombre**: 120 m es la altura máxima de la categoría abierta en la UE; «cota» es la marca de altura de los mapas. El titular une las dos alturas: «Crecí a ras de agua. Ahora vuelo a 120 metros.»
- **Concepto**: **la página es un vuelo**. Despegue (Portada), capturas (Cuaderno), ruta (Ruta), en tierra (Quién vuela) y aterrizaje (Contacto). Cada animación tiene que contar algo de ese vuelo; no añadas animaciones decorativas.

## Stack

| Pieza | Versión | Nota |
| --- | --- | --- |
| Astro | 7.5.0 | Distinta de la del resto del monorepo (5.18): npm la instala en `sites/drone/node_modules` |
| Tailwind CSS | 4.3.5 | Con tokens propios, **no** usa `@francastell/ui` (identidad visual distinta) |
| anime.js | 5.0.1 | `animate`, `createTimeline`, `onScroll`, `svg.createDrawable`, `svg.createMotionPath`, `splitText` |
| TypeScript | 6.0.3 | No subas a la 7: `@astrojs/check` 0.9.12 solo acepta `^5 \|\| ^6` |
| d3-geo / topojson-client / world-atlas | 3.1.2 / 3.1.0 / 2.0.2 | Solo en build (mapas del mundo y de Menorca) |
| Fuentes | Big Shoulders, B612, B612 Mono, Newsreader | Fontsource, autoalojadas |
| sharp | 0.35.6 | Imágenes |
| Cloudflare | Worker `drone`, Static Assets | Custom Domain `mydrone.francastell.com` en `wrangler.toml` |

Versiones exactas (`--save-exact`). No añadas dependencias sin una razón clara.

## Comandos

```bash
# desde la raíz del monorepo
npm run dev:drone
npm run build:drone
npm run check -w @francastell/drone   # debe dar 0 errores

# desde sites/drone, tras build: sirve dist/ igual que Cloudflare
npx wrangler dev
npm run menorca        # regenera src/data/menorca.json desde OpenStreetMap
```

**Verificación obligatoria**: `check` y `build` sin errores. Si el cambio es visual o de animación, revísalo a 1440 px y a 390 px **en los tres idiomas** (el catalán y el inglés suelen ser más largos), con movimiento reducido (`prefers-reduced-motion`) y sin JavaScript.

> `wrangler dev` lee el manifiesto de `dist/` al arrancar. Si reconstruyes, reinícialo o servirá 404.

## Mapa del código

| Ruta | Responsabilidad |
| --- | --- |
| `src/i18n/textos.ts` | **Todos** los textos de la interfaz, incluidos los estados del HUD. `es` define el tipo `Textos`; `ca` y `en` deben cumplirlo |
| `src/config.ts` | Correo, Instagram, `formEndpoint` e `indexar` |
| `src/content.config.ts` | Esquema de `vuelos` (`pais` ISO, `altura` y `camara` opcionales, `orden`, `descripcion.{es,ca,en}`) |
| `src/lib/vuelos.ts` | `getVuelos(idioma)`: orden cronológico, número de vuelo, país traducido y texto alternativo |
| `src/components/Inicio.astro` | La página completa; `pages/index.astro`, `ca/index.astro` y `en/index.astro` solo eligen el idioma |
| `src/components/Portada.astro` | Despegue: perfil de costa (mar a 0 m, techo de 120 m, kayak, acantilado de marès con cueva). El dron sube del kayak a los 120 m; recibe `vuelos` para las capturas |
| `src/components/Cuaderno.astro` | Galería con la animación de captura por foto; `Visor.astro` es el `<dialog>` |
| `src/components/Ruta.astro` | Mapa fijo (`sticky`) en una pista alta; el scroll mueve el dron por la ruta |
| `src/components/SobreMi.astro` | Bio + Menorca (`src/data/menorca.json`), con flecha y distancia a Barcelona calculadas |
| `src/components/Contacto.astro` | Aterrizaje en la plataforma + formulario |
| `src/components/Telemetria.astro` | Indicador fijo abajo a la izquierda (lg+) |
| `src/components/Dron.astro` | Dron visto desde arriba, como `<svg>` suelto o como `<g>` dentro de otro SVG |
| `src/scripts/movimiento.ts` | `reducido`, `girarHelices`, `pararHelices`, `contar` |
| `src/scripts/titulos.ts` | `revelarTitulos()`: los `[data-titulo]` suben línea a línea al entrar |
| `scripts/menorca.mjs` | Descarga la relación OSM 6076061, une los tramos, simplifica (50 m) y corrige el sentido del anillo |

## Contratos entre componentes

- **Idioma**: todos los componentes reciben `idioma` y leen `textos[idioma]`. No escribas texto visible directamente en una plantilla.
- **Tema de la cabecera**: cada sección lleva `data-tema="oscuro|claro"`. La cabecera fija cambia de color según la sección que tiene debajo.
- **Telemetría**: solo aparece con una foto del cuaderno (`[data-captura]`) cerca del centro de la pantalla, y lee sus `data-hud-alt`, `data-hud-num`, `data-hud-lat` y `data-hud-lon`. El resto de secciones tiene su propio instrumento (escala de altitud de la portada, panel de la ruta, plataforma del contacto).
- **Despegue sin parpadeo**: un script en línea del `<head>` pone `.intro` en `<html>` si hay JS y movimiento permitido. El CSS oculta los `[data-intro]`, deja el dron en el kayak (`--alt: 0`) y esconde las líneas de cota y el titular. Las animaciones `rescate*` lo dejan todo en su estado final a los 10 s si el script no llega a ejecutarse.
- **Geometría de la portada**: todo cuelga de variables CSS en `.portada`: `--H` (alto de la escena), `--y0` (mar), `--y120` (techo), `--xd` (vertical del dron, dentro del marco de 1600 px) y `--alt` (0–1). El script solo anima `--alt`; dron, escala, campo de visión y cifra se calculan a partir de ella. Lo que va encima de una cota se ancla con `top` + `translate`, no con `bottom`, porque el texto de debajo del agua está en el flujo y puede alargar la portada en móviles bajos.
- **Rellenar el contacto**: un enlace con `data-motivo` (`negocio` | `sesion` | `copia` | `otro`) y opcionalmente `data-foto` rellena el formulario. También funcionan `?motivo=` y `?foto=`.
- **Visor**: `[data-visor="<índice>"]` abre `<dialog id="visor">`. Los datos van en `#visor-datos`.
- **Número de vuelo**: lo calcula `getVuelos()`. No añadas `numero` al YAML.

## Animación (anime.js 5)

- **Movimiento reducido**: cada script comprueba `reducido` y, si es así, no anima. El HTML sin JS ya es el estado final. Nunca ocultes contenido por CSS fuera de `.intro`; en las secciones bajo la portada, el estado inicial lo pone el script con `utils.set()`.
- **`onScroll` y umbrales**: la forma corta es `'<contenedor> <objetivo>'`. Por ejemplo, `enter: '88% top'` significa «el 88 % de la ventana toca el borde superior del objetivo». Para la pista de la ruta: `enter: 'top top'`, `leave: 'bottom bottom'`, `sync: 0.4` (suavizado).
- **Animaciones de entrada**: usa `onScroll({ onEnter: () => anim.play(), repeat: false })`. Con `autoplay: onScroll()` sin `sync`, el modo por defecto es `'play pause'`, y si el usuario baja deprisa la animación se queda a medias.
- **SVG**: las hélices y los drones animados llevan `.helice` o `.gira` (`transform-box: fill-box; transform-origin: center`). Las transformaciones CSS de anime.js sustituyen el atributo `transform`: anima un `<g>` envoltorio, no el que lleva `transform="…"`.
- **Motion path**: `svg.createMotionPath(path)` sobre un `<g>` del mismo SVG, dibujado centrado en (0,0). Quita el atributo `transform` inicial antes de animar.
- **Titulares** con `splitText(…, { lines: { wrap: 'clip' } })`. El CSS da aire arriba a la caja de recorte para no cortar las tildes (`É`, `Í`) con el `line-height` de 0,86.

## Convenciones de diseño

- **Paleta**:
  - Fondos: `abismo` #061219 en el aire, `cal` #f2f3ef en tierra; `abismo-2` y `cal-2` para paneles.
  - Texto: `tinta` #0b2430 y `piedra` #56676d sobre cal; `cal` y `niebla` #93a9b0 sobre abismo.
  - Acentos: `cala` #2fd1c1 sobre oscuro y `cala-hondo` #0a7d75 sobre claro (AA); `baliza` #ff6b2c para CTA, puntos alcanzados y estados (como texto solo sobre oscuro); `mares` #d8b27a para la isla.
  - Usa siempre los tokens.
- **Tipografía**:
  - `titular`: Big Shoulders, 800, mayúsculas, interlineado 0,86.
  - `toponimo`: Newsreader en cursiva, solo para nombres de lugar.
  - `telemetria`: B612 Mono en mayúsculas, con cifras tabulares. No la combines con `text-xs`/`text-sm`.
  - Cuerpo: B612.
- **Metros**: dentro de `telemetria`, el metro va con `<span class="normal-case">m</span>`.
- **Espacios en Astro 7**: Astro elimina los espacios entre expresiones separadas por un salto de línea. Usa template strings: `` {`${a} · ${b}`} ``.
- **Calidad mínima**: foco visible, texto alternativo en cada foto, diseño responsive desde 360 px y HUD con `aria-hidden` (sus datos están también en texto).

## Contenido y datos

- **Bio de «Quién vuela»**: es un borrador creativo que el propietario pidió escribir a partir de lo que contó. No añadas más hechos biográficos, precios, plazos, número de operador AESA ni clientes sin preguntar.
- **Promesas de servicio**: nada de «vuelo en cualquier sitio». Barcelona y buena parte de Menorca tienen zonas geográficas UAS. Los textos dicen que se comprueba el espacio aéreo antes de cada encargo; mantenlo.
- **Datos calculados, no inventados**: los km de la ruta (en línea recta), la distancia Ciutadella–Barcelona y las coordenadas salen de d3-geo en build.
- **Costa de Menorca**: © colaboradores de OpenStreetMap (ODbL). La atribución está en el pie del mapa; no la quites.
- **Fotos en `src/`, nunca en `public/`**: el build quita EXIF/XMP. Las coordenadas se redondean al minuto (`coordenada()`); no aumentes la precisión.
- **`indexar`**: sigue en `false` hasta que el propietario dé por buena la bio. Cámbialo solo si él lo pide.
- **Telemetría**: `altura` y `camara` solo se rellenan con datos del propio archivo (Lightroom los borra). No los estimes; sin dato, la web muestra «—».
- **Nombres de lugar**: pon solo lo que se puede comprobar (GPS, inscripciones, monumentos inequívocos). Si dudas, usa la ciudad.

## Changelog

Los cambios de esta web van en `sites/drone/CHANGELOG.md` (entrada nueva arriba, `DD-MM-YYYY`, **Qué cambió** / **Por qué**). Los cambios que afectan al monorepo van también en el `CHANGELOG.md` de la raíz.
