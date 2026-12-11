<p align="center">
  <img src="public/favicon.svg" width="72" height="72" alt="Logotipo de Cota 120: vértice geodésico magenta sobre fondo azul marino">
</p>

<h1 align="center">Cota 120</h1>

<p align="center">
  Fotografía aérea con dron de Francesc Castell, menorquín afincado en Barcelona.<br>
  <a href="https://drone.francastell.com">drone.francastell.com</a> · castellano, català, English
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-7.5-13203a?logo=astro&logoColor=white" alt="Astro 7.5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-13203a?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3">
  <img src="https://img.shields.io/badge/Cloudflare-Workers-13203a?logo=cloudflare&logoColor=white" alt="Cloudflare Workers">
</p>

Web de una sola página para enseñar las fotos y conseguir encargos: sesiones para negocios (alojamientos, restaurantes, empresas de kayak o barcos, inmobiliarias), sesiones para particulares y copias o licencias de las fotos. El nombre viene de los 120 m de altura máxima de la categoría abierta en la UE. El titular de la portada cuenta la historia: «Crecí a ras de agua. Ahora vuelo a 120 metros.»

- **Cuaderno de vuelo**: galería sin recortes con visor a pantalla completa.
- **Altímetro**: instrumento fijo que sube con la foto que está en pantalla y vuelve a 0 m («a ras de agua») en el contacto.
- **Mapa de vuelos**: SVG generado en build con la ruta entre vuelos.
- **Encargos**: tres servicios y cómo funciona un encargo, conectados al formulario.
- **Tres idiomas**: `/` en castellano, `/ca/` en catalán y `/en/` en inglés.

## Arquitectura

![Diagrama: el contenido de sites/drone se compila con Astro en Workers Builds, se publica como Static Assets en el Worker drone con el Custom Domain drone.francastell.com, y el formulario acaba en hola@francastell.com](docs/arquitectura.png)

- **Estático**: no hay servidor ni base de datos. El Worker `drone` solo sirve Static Assets.
- **Worker independiente**: no comparte despliegue con `portfolio` ni con `aiops-landing`, así que un build roto de una web no tumba las otras.
- **Idiomas**: Astro i18n con `prefixDefaultLocale: false`. Los textos están en `src/i18n/textos.ts`. Los nombres de lugar no se traducen y los de país salen de `Intl.DisplayNames`.
- **Imágenes**: `astro:assets` + sharp generan WebP en varios tamaños y **eliminan el EXIF/GPS** de las fotos del dron.
- **Contacto**: `hola@francastell.com` ya existe en Cloudflare Email Routing. Con `formEndpoint` vacío, el formulario abre la app de correo del visitante.
- **Dominio**: `[[routes]]` con `custom_domain = true` en `wrangler.toml`. En el primer despliegue, Cloudflare crea el registro DNS y el certificado.

## Puesta en marcha

Desde la raíz del monorepo:

```bash
npm install
npm run dev:drone      # http://localhost:4321
npm run build:drone    # genera sites/drone/dist/
```

Desde `sites/drone/`:

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera `dist/` |
| `npm run check` | Comprueba tipos y plantillas |
| `npx wrangler dev` | Sirve `dist/` como lo hará Cloudflare (404 por idioma, cabeceras) |
| `npm run placeholders` | Regenera las ilustraciones de ejemplo |

## Configuración

| Archivo | Qué tiene |
| --- | --- |
| [`src/config.ts`](src/config.ts) | Correo, Instagram, `formEndpoint` e `indexar` |
| [`src/i18n/textos.ts`](src/i18n/textos.ts) | Todos los textos en los tres idiomas: portada, servicios, bio, formulario |
| [`astro.config.mjs`](astro.config.mjs) | Dominio (`site`) e idiomas |
| [`wrangler.toml`](wrangler.toml) | Worker `drone` y Custom Domain |

> [!IMPORTANT]
> La web se publica con `indexar = false` (`noindex` y sin sitemap en `robots.txt`) mientras tenga fotos de ejemplo. Cámbialo a `true` cuando estén las reales. La historia de «Quién vuela» es un borrador: revísala en `src/i18n/textos.ts`.

## Añadir un vuelo

1. Copia la foto a `src/content/vuelos/`, por ejemplo `cala-macarella.jpg`.
2. Crea al lado `cala-macarella.yaml`:

   ```yaml
   lugar: Cala Macarella
   region: Menorca
   pais: ES                # código ISO de dos letras
   fecha: 2026-07-14
   lat: 39.94
   lon: 3.94
   altura: 90              # metros sobre el punto de despegue
   foto: ./cala-macarella.jpg
   descripcion:
     es: Agua turquesa entre pinos y roca caliza, vista desde arriba.
     ca: Aigua turquesa entre pins i roca calcària, vista des de dalt.
     en: Turquoise water between pines and limestone, seen from above.
   destacada: true         # opcional: la usa como portada
   ```

3. Borra los vuelos de ejemplo (llevan `ejemplo: true`). Cuando no quede ninguno, desaparece el aviso de ilustraciones de ejemplo.

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `lugar`, `region` | `lugar` sí | Nombre local, no se traduce: `Cala Macarella` en los tres idiomas |
| `pais` | Sí | ISO 3166-1 (`ES`, `PT`…). Se traduce solo |
| `fecha` | Sí | `AAAA-MM-DD`. Ordena el cuaderno y la ruta del mapa |
| `lat`, `lon` | Sí | Grados decimales. En la web se redondean al minuto (≈1,8 km) |
| `altura` | Sí | Metros. El altímetro llega hasta 120 |
| `descripcion.es` | Sí | Texto alternativo. Si falta `ca` o `en`, se usa el castellano |
| `foco` | No | `object-position` de CSS. Por defecto `50% 50%` |
| `destacada`, `ejemplo` | No | Portada / ilustración de ejemplo |

> [!TIP]
> Las fotos DJI guardan la posición y la altura relativa: `exiftool -n -GPSLatitude -GPSLongitude -RelativeAltitude foto.jpg`.

> [!WARNING]
> Pon las fotos siempre en `src/`, nunca en `public/`: lo que hay en `public/` se publica tal cual, con el GPS exacto.

## Estructura

```text
sites/drone/
├── astro.config.mjs        # site, i18n, build.format = 'preserve'
├── wrangler.toml           # Worker "drone" + Custom Domain
├── docs/                   # Diagrama (SVG fuente + PNG)
├── public/                 # favicon y _headers
├── scripts/placeholders.mjs
└── src/
    ├── config.ts           # contacto e indexación
    ├── content.config.ts   # esquema de "vuelos"
    ├── content/vuelos/     # .yaml + .jpg por vuelo
    ├── i18n/               # idiomas.ts y textos.ts
    ├── components/         # Inicio (página completa), Portada, Cuaderno, Visor, Mapa…
    ├── layouts/Base.astro  # <head>, hreflang, Open Graph
    ├── lib/                # vuelos y formatos de telemetría
    ├── pages/              # index, ca/, en/, 404 por idioma, robots y sitemap
    └── styles/global.css   # tokens de diseño
```

## Publicar

Workers Builds despliega cada push a `main` que toque `sites/drone/**`. El Worker `drone` se configura con root directory `/sites/drone/`, build `npm run build` y deploy `npx wrangler deploy`. Los detalles están en [`.agents/skills/deploy-cloudflare/SKILL.md`](../../.agents/skills/deploy-cloudflare/SKILL.md).

> [!NOTE]
> En la UE, un dron con cámara obliga a registrarse como operador aunque pese menos de 250 g, y AESA exige un seguro de responsabilidad civil ([registro de operador](https://www.seguridadaerea.gob.es/es/ambitos/drones/registro-de-operador-de-drones-uas)). Antes de cada vuelo, consulta las zonas geográficas UAS en [ENAIRE Drones](https://drones.enaire.es/).
