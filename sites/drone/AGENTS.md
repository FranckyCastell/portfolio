# AGENTS.md · sites/drone

Contexto para agentes que trabajen en `sites/drone`. Las reglas del monorepo están en el `AGENTS.md` de la raíz; este archivo añade lo específico de esta web.

## Qué es

- **Marca**: **Cota 120**, la web de fotografía aérea de Francesc Castell en `drone.francastell.com`.
- **Objetivo**: conseguir encargos. Por orden de prioridad: sesiones para negocios, sesiones para particulares y copias o licencias de fotos.
- **Propietario**: es **de Menorca y vive en Barcelona**. Creció haciendo kayak por la costa y entrando en cuevas desde el agua. Vuela un **DJI Lito 1** (sensor CMOS de 1/2", hasta 48 MP, menos de 249 g, C0; datos de dji.com).
- **Idiomas**: castellano (`/`, por defecto), catalán (`/ca/`) e inglés británico (`/en/`). El código y los comentarios van en castellano.
- **Nombre**: 120 m es la altura máxima de la categoría abierta en la UE; «cota» es la marca de altura de los mapas. El titular conecta las dos alturas: «Crecí a ras de agua. Ahora vuelo a 120 metros.»

## Stack

| Pieza | Versión | Nota |
| --- | --- | --- |
| Astro | 7.5.0 | Distinta de la del resto del monorepo (5.18): npm la instala en `sites/drone/node_modules` |
| Tailwind CSS | 4.3.5 | Con tokens propios, **no** usa `@francastell/ui` (identidad visual distinta) |
| TypeScript | 6.0.3 | No subas a la 7: `@astrojs/check` 0.9.12 solo acepta `^5 \|\| ^6` |
| d3-geo / topojson-client / world-atlas | 3.1.2 / 3.1.0 / 2.0.2 | Solo en build |
| sharp | 0.35.6 | Imágenes y placeholders |
| Cloudflare | Worker `drone`, Static Assets | Custom Domain `drone.francastell.com` en `wrangler.toml` |

Versiones exactas (`--save-exact`). No añadas dependencias sin una razón clara.

## Comandos

```bash
# desde la raíz del monorepo
npm run dev:drone
npm run build:drone
npm run check -w @francastell/drone   # debe dar 0 errores

# desde sites/drone, tras build: sirve dist/ igual que Cloudflare
npx wrangler dev
```

**Verificación obligatoria**: `check` y `build` sin errores. Si el cambio es visual, revísalo a 1440 px y a 390 px **en los tres idiomas**. El catalán y el inglés suelen ser más largos.

> `wrangler dev` lee el manifiesto de `dist/` al arrancar. Si reconstruyes, reinícialo o servirá 404.

## Mapa del código

| Ruta | Responsabilidad |
| --- | --- |
| `src/i18n/idiomas.ts` | Lista de idiomas, etiquetas BCP 47 y `rutaInicio()` |
| `src/i18n/textos.ts` | **Todos** los textos de la interfaz. `es` define el tipo `Textos`; `ca` y `en` deben cumplirlo |
| `src/config.ts` | Correo, Instagram, `formEndpoint` e `indexar` (datos que no dependen del idioma) |
| `src/content.config.ts` | Esquema Zod de `vuelos` (`pais` ISO, `descripcion.{es,ca,en}`, `ejemplo`) |
| `src/lib/vuelos.ts` | `getVuelos(idioma)`: orden cronológico, número de vuelo, país traducido y texto alternativo |
| `src/components/Inicio.astro` | La página completa; `pages/index.astro`, `ca/index.astro` y `en/index.astro` solo eligen el idioma |
| `src/components/Error404.astro` | 404 por idioma (Workers sirve el `404.html` más cercano) |
| `src/pages/sitemap.xml.ts`, `robots.txt.ts` | Sitemap con hreflang; `robots.txt` solo anuncia el sitemap si `indexar` |
| `public/_headers` | Cabeceras de seguridad y caché inmutable de `/_astro/*` |
| `wrangler.toml` | Worker `drone`, `workers_dev = false`, Custom Domain |

## Contratos entre componentes

- **Idioma**: todos los componentes reciben `idioma` y leen `textos[idioma]`. No escribas texto visible directamente en una plantilla.
- **Altímetro**: lee `data-hud-alt`, `data-hud-num`, `data-hud-lat`, `data-hud-lon` y `data-hud-oscuro`. El activo es el más cercano al centro de la pantalla.
- **Rellenar el contacto**: un enlace con `data-motivo` (`negocio` | `sesion` | `copia` | `otro`) y opcionalmente `data-foto` rellena el formulario. También funcionan `?motivo=` y `?foto=`. Los motivos son las claves de `textos.*.contacto.motivos`.
- **Visor**: `[data-visor="<índice>"]` abre `<dialog id="visor">`. Los datos van en `#visor-datos`.
- **Número de vuelo**: lo calcula `getVuelos()`. No añadas `numero` al YAML.

## Convenciones de diseño

- **Paleta** (carta aeronáutica VFR): `bruma` #e8ecea, `papel` #f5f7f6, `tinta` #13203a, `pizarra` #56627a, `curva` #b7c2c0, `magenta` #b0136e, `magenta-claro` #f06bb5 (solo sobre fondo oscuro) y `noche` #0b1322. Usa siempre los tokens.
- **Tipografía**:
  - `titular`: Archivo a anchura 125 %.
  - `toponimo`: Newsreader cursiva, solo para nombres de lugar.
  - `telemetria`: Martian Mono estrecha y en mayúsculas. No la combines con `text-xs`/`text-sm`.
- **Metros**: dentro de `telemetria`, el metro va con `<span class="normal-case">m</span>`.
- **Espacios en Astro 7**: Astro elimina los espacios entre expresiones separadas por un salto de línea. Usa template strings: `` {`${a} · ${b}`} ``.
- **Gesto llamativo**: solo el altímetro y la animación de despegue de la portada. No añadas más animaciones.
- **Calidad mínima**: foco visible, `prefers-reduced-motion`, texto alternativo en cada foto y diseño responsive desde 390 px.

## Contenido y datos

- **La bio de «Quién vuela»** es un borrador creativo que el propietario pidió escribir a partir de lo que contó (Menorca, la costa, las cuevas, el kayak). No añadas más hechos biográficos, precios, plazos, número de operador AESA ni clientes sin preguntar.
- **Promesas de servicio**: nada de «vuelo en cualquier sitio». Barcelona y buena parte de Menorca tienen zonas geográficas UAS. Los textos dicen que se comprueba el espacio aéreo antes de cada encargo; mantenlo.
- **Fotos en `src/`, nunca en `public/`**: el build quita EXIF/XMP (comprobado con una imagen con GPS de prueba).
- **Coordenadas**: redondeadas al minuto (`coordenada()`). No aumentes la precisión.
- **`indexar = false`** mientras haya vuelos con `ejemplo: true`.

## Changelog

Los cambios de esta web van en `sites/drone/CHANGELOG.md` (entrada nueva arriba, `DD-MM-YYYY`, **Qué cambió** / **Por qué**). Los cambios que afectan al monorepo van también en el `CHANGELOG.md` de la raíz.
