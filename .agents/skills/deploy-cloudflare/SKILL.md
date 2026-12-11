---
name: deploy-cloudflare
description: Build y despliegue de los tres Workers (portfolio, aiops-landing y drone) en Cloudflare, rutas, DNS y verificación. Úsala al tocar wrangler.toml, worker.ts, rutas o DNS.
---

# Build y despliegue

Tres Workers, uno por web: `portfolio`, `aiops-landing` y `drone`.

## Build

Node 24 es obligatorio para Astro 5 + Tailwind 4. Desde la raíz del repo:

```bash
export PATH="$HOME/.nvm/versions/node/v24.12.0/bin:$PATH"
npm run build          # ambos sitios
npm run build:aiops    # solo sites/aiops
```

Salida en `sites/portfolio/dist/` y `sites/aiops/dist/`. El build debe terminar
sin errores antes de commitear.

## Tres Workers, un repo

| Worker | Root directory | Build | Deploy |
| :--- | :--- | :--- | :--- |
| `portfolio` | `/sites/portfolio/` | `npm run build` | `npx wrangler deploy` |
| `aiops-landing` | `/sites/aiops/` | `npm run build` | `npx wrangler deploy` |
| `drone` | `/sites/drone/` | `npm run build` | `npx wrangler deploy` |

Todos están conectados a este repo en **Cloudflare Workers Builds**. Cada push a
`main` construye y despliega. No hace falta `wrangler deploy` manual.

Ramas que no son `main`: `portfolio` tiene un segundo trigger, "Deploy non-production
branches", con root directory `/sites/portfolio/`, watch paths `sites/portfolio/**`
y `packages/**`, y deploy **`npx wrangler versions upload`**. Sube una versión de
prueba con su URL de preview y **no toca producción**. Nunca pongas
`wrangler deploy` en un trigger de ramas: publicaría cualquier rama en producción.

Watch paths por worker: `sites/<sitio>/**` y `packages/**`. Un cambio en
`packages/ui/theme.css` debe reconstruir portfolio y aiops. `drone` solo vigila
`sites/drone/**`, porque no usa `packages/ui`.

## `sites/portfolio/wrangler.toml`

```toml
name = "portfolio"
main = "src/worker.ts"

[assets]
directory = "./dist"
binding = "ASSETS"
html_handling = "drop-trailing-slash"
run_worker_first = true
```

### `run_worker_first` (crítico)

Sin `run_worker_first = true`, el router de Assets sirve `/` y cualquier ruta
existente **antes** de ejecutar `src/worker.ts`. El 301 de `/aiops` nunca se
ejecuta.

## `sites/aiops/wrangler.toml`

```toml
name = "aiops-landing"

[assets]
directory = "./dist"
html_handling = "drop-trailing-slash"

[[routes]]
pattern = "aiops.francastell.com/*"
zone_name = "francastell.com"
```

Assets puros, sin script: la landing es el `index.html` de su propio build, así
que el router de Assets la sirve directamente en `/`. La ruta se declara aquí
para que un redeploy no pueda perderla.

## `sites/drone/wrangler.toml`

```toml
name = "drone"
compatibility_date = "2026-12-10"
workers_dev = false

[assets]
directory = "./dist"
html_handling = "auto-trailing-slash"
not_found_handling = "404-page"

[[routes]]
pattern = "mydrone.francastell.com"
custom_domain = true
```

- **Custom Domain**: en el primer `wrangler deploy`, Cloudflare crea el registro
  DNS y el certificado de `mydrone.francastell.com`. No crees el registro a mano:
  un Custom Domain no se puede crear sobre un hostname que ya tiene un CNAME.
- **404 por idioma**: `not_found_handling = "404-page"` sirve el `404.html` más
  cercano: `/ca/x` devuelve `ca/404.html` y `/en/x` devuelve `en/404.html`. Por eso
  Astro usa `build.format: 'preserve'`.
- **`auto-trailing-slash`**: `/ca` hace 307 a `/ca/`, que es la URL canónica.
- **Cabeceras**: `public/_headers` (seguridad y caché inmutable de `/_astro/*`).
  Solo se aplican porque el Worker no tiene script.
- **Alta en Workers Builds**: en el dashboard, Workers & Pages → Create → Import a
  repository → `Portfolio`, nombre `drone` (tiene que coincidir con `name` del
  toml), root directory `/sites/drone/`, build `npm run build`, deploy
  `npx wrangler deploy`, rama `main` y watch path `sites/drone/**`.

## Dominios

| Host | Worker | Qué sirve |
| :--- | :--- | :--- |
| `francastell.com` | `portfolio` | Portfolio (7 páginas) vía **Custom Domain** (dashboard) |
| `www.francastell.com` | `portfolio` | CNAME al apex, 301 |
| `aiops.francastell.com` | `aiops-landing` | Landing de AIOps vía route declarada en el repo |
| `mydrone.francastell.com` | `drone` | Cota 120 (es/ca/en) vía **Custom Domain** declarado en el repo |

DNS: `AAAA aiops` → `100::`, proxied. `drone` lo crea el Custom Domain al
desplegar. El resto de registros (MX/TXT de Email Routing, DKIM, SPF) no se tocan.

### `sites/portfolio/src/worker.ts`

- `*.workers.dev` → 301 a `francastell.com`.
- `/aiops` y `/aiops/` → 301 a `https://aiops.francastell.com/`.
- Todo lo demás → assets.

## Comprobar

```bash
curl -sI https://francastell.com/aiops | head -3      # 301 -> aiops
curl -s -o /dev/null -w '%{http_code}\n' https://francastell.com
curl -s -o /dev/null -w '%{http_code}\n' https://aiops.francastell.com
curl -s https://aiops.francastell.com | grep -o '<title>[^<]*'
for p in / /ca/ /en/; do curl -s -o /dev/null -w "$p %{http_code}\n" https://mydrone.francastell.com$p; done
curl -s -o /dev/null -w '%{http_code}\n' https://mydrone.francastell.com/ca/no-existe   # 404 en catalán
```

## Gotchas

- **Trailing slash:** `html_handling = "drop-trailing-slash"` mantiene `/about` en 200 y redirige `/about/` a `/about`. El sitemap usa rutas sin barra.
- **Assets primero:** ver `run_worker_first`.
- **Root directory:** si cambia la estructura de carpetas, actualiza el root directory de cada Worker en Workers Builds **antes** del merge, o el build falla. Un build fallido no borra el despliegue anterior, así que el sitio sigue sirviendo la última versión buena.
- **Cache:** el HTML puede tardar unos segundos en propagar tras el deploy. Verifica con una query (`?v=2`) antes de asumir un fallo.
- **wrangler local:** el token OAuth de `~/.wrangler` puede estar caducado. No dependas de `wrangler deploy`; usa el push.
