---
name: deploy-cloudflare
description: Build y despliegue de los dos Workers (portfolio y aiops-landing) en Cloudflare, rutas, DNS y verificación. Úsala al tocar wrangler.toml, worker.ts, rutas o DNS.
---

# Build y despliegue

## Build

Node 24 es obligatorio para Astro 5 + Tailwind 4. Desde la raíz del repo:

```bash
export PATH="$HOME/.nvm/versions/node/v24.12.0/bin:$PATH"
npm run build          # ambos sitios
npm run build:aiops    # solo sites/aiops
```

Salida en `sites/portfolio/dist/` y `sites/aiops/dist/`. El build debe terminar
sin errores antes de commitear.

## Dos Workers, un repo

| Worker | Root directory | Build | Deploy |
| :--- | :--- | :--- | :--- |
| `portfolio` | `/sites/portfolio/` | `npm run build` | `npx wrangler deploy` |
| `aiops-landing` | `/sites/aiops/` | `npm run build` | `npx wrangler deploy` |

Ambos están conectados a este repo en **Cloudflare Workers Builds**. Cada push a
`main` construye y despliega. No hace falta `wrangler deploy` manual.

Watch paths por worker: `sites/<sitio>/**` y `packages/**`. Un cambio en
`packages/ui/theme.css` debe reconstruir los dos.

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

## Dominios

| Host | Worker | Qué sirve |
| :--- | :--- | :--- |
| `francastell.com` | `portfolio` | Portfolio (7 páginas) vía **Custom Domain** (dashboard) |
| `www.francastell.com` | `portfolio` | CNAME al apex, 301 |
| `aiops.francastell.com` | `aiops-landing` | Landing de AIOps vía route declarada en el repo |

DNS: `AAAA aiops` → `100::`, proxied. El resto de registros (MX/TXT de Email
Routing, DKIM, SPF) no se tocan.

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
```

## Gotchas

- **Trailing slash:** `html_handling = "drop-trailing-slash"` mantiene `/about` en 200 y redirige `/about/` a `/about`. El sitemap usa rutas sin barra.
- **Assets primero:** ver `run_worker_first`.
- **Root directory:** si cambia la estructura de carpetas, actualiza el root directory de cada Worker en Workers Builds **antes** del merge, o el build falla. Un build fallido no borra el despliegue anterior, así que el sitio sigue sirviendo la última versión buena.
- **Cache:** el HTML puede tardar unos segundos en propagar tras el deploy. Verifica con una query (`?v=2`) antes de asumir un fallo.
- **wrangler local:** el token OAuth de `~/.wrangler` puede estar caducado. No dependas de `wrangler deploy`; usa el push.
