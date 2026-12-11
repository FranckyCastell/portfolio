<p align="center">
  <img src="public/favicon.svg" width="72" height="72" alt="Logotipo de Cota 120: vértice geodésico naranja sobre fondo azul abismo">
</p>

<h1 align="center">Cota 120</h1>

<p align="center">
  Fotografía aérea con dron de Francesc Castell, menorquín afincado en Barcelona.<br>
  <a href="https://mydrone.francastell.com">mydrone.francastell.com</a> · castellano, català, English
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-7.5-13203a?logo=astro&logoColor=white" alt="Astro 7.5">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-13203a?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3">
  <img src="https://img.shields.io/badge/anime.js-5.0-13203a" alt="anime.js 5.0">
  <img src="https://img.shields.io/badge/Cloudflare-Workers-13203a?logo=cloudflare&logoColor=white" alt="Cloudflare Workers">
</p>

Web de una sola página para enseñar las fotos y que quien las vea pueda escribir para pedir una sesión, una copia o una licencia (el formulario de contacto tiene esos motivos). El nombre viene de los 120 m de altura máxima de la categoría abierta en la UE. El titular de la portada cuenta la historia: «Crecí a ras de agua. Ahora vuelo a 120 metros.»

La página es un vuelo completo, animado con anime.js:

| Sección | Qué pasa |
| --- | --- |
| **Despegue** (portada) | El titular hecho escena: un perfil de costa visto de lado, con el mar a 0 m y la línea de 120 m arriba. El dron despega del kayak y sube con su escala de altitud; el campo de visión de la cámara crece con la altura. «Crecí a ras de agua» sale del agua y «Ahora vuelo a 120 metros» cuelga del techo. En pantallas grandes pasan las últimas capturas |
| **Cuaderno de vuelo** | Cada foto entra como una captura: se abre el encuadre, la imagen se aleja, cuenta la altitud y hay un destello. Visor a pantalla completa |
| **La ruta** | Mapa fijo mientras haces scroll, encuadrado en la zona de los vuelos. El dron vuela de una parada a la siguiente (las fotos a menos de 3 km son una misma parada) y marca el tramo y los kilómetros en línea recta |
| **Quién vuela** | Menorca con su costa real (OpenStreetMap). La costa se dibuja y el agua poco profunda se extiende alrededor |
| **Contacto** | El aterrizaje: el dron baja a la plataforma y para las hélices |

En el cuaderno, un indicador fijo con el dron muestra la telemetría de la foto que tienes delante (desde 1024 px de ancho). Hay tres idiomas: `/` en castellano, `/ca/` en catalán y `/en/` en inglés.

## Arquitectura

![Diagrama: el contenido de sites/drone se compila con Astro en Workers Builds, se publica como Static Assets en el Worker drone con el Custom Domain mydrone.francastell.com, y el formulario acaba en hola@francastell.com](docs/arquitectura.png)

- **Estático**: no hay servidor ni base de datos. El Worker `drone` solo sirve Static Assets.
- **Worker independiente**: no comparte despliegue con `portfolio` ni con `aiops-landing`, así que un build roto de una web no tumba las otras.
- **Idiomas**: Astro i18n con `prefixDefaultLocale: false`. Los textos están en `src/i18n/textos.ts`. Los nombres de lugar no se traducen y los de país salen de `Intl.DisplayNames`.
- **Imágenes**: `astro:assets` + sharp generan WebP en varios tamaños y **eliminan el EXIF/GPS** de las fotos del dron.
- **Animación**: anime.js 5. Junto con el resto de scripts suma unos 36 KB comprimidos. Sin JavaScript, o con `prefers-reduced-motion`, todo se ve en su estado final: no se oculta nada.
- **Mapas en build**: d3-geo dibuja el mundo (`world-atlas`) y Menorca (`src/data/menorca.json`, generado desde OpenStreetMap). El navegador no descarga ninguna librería de mapas.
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
| `npm run menorca` | Vuelve a descargar y simplificar la costa de Menorca desde OpenStreetMap |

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
   altura: 90              # opcional: metros sobre el punto de despegue
   camara: -90             # opcional: inclinación de la cámara (−90 = recto abajo)
   orden: 1                # opcional: posición en el cuaderno
   foto: ./cala-macarella.jpg
   descripcion:
     es: Agua turquesa entre pinos y roca caliza, vista desde arriba.
     ca: Aigua turquesa entre pins i roca calcària, vista des de dalt.
     en: Turquoise water between pines and limestone, seen from above.
   destacada: true         # opcional: imagen al compartir el enlace
   ```

3. Exporta la foto a unos 2800 px de ancho y sin metadatos: el repo es público y el original lleva el GPS exacto. El build vuelve a quitar los metadatos de lo que se publica.

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `lugar`, `region` | `lugar` sí | Nombre local, no se traduce: `Cala Macarella` en los tres idiomas |
| `pais` | Sí | ISO 3166-1 (`ES`, `PT`…). Se traduce solo |
| `fecha` | Sí | `AAAA-MM-DD` o con hora (`2026-12-02T12:18:41Z`). Numera los vuelos y ordena la ruta |
| `lat`, `lon` | Sí | Grados decimales. En la web se redondean al minuto (≈1,8 km) |
| `altura` | No | Metros. El altímetro llega hasta 120. Sin dato, la web muestra «—» |
| `camara` | No | Grados de −90 (recto abajo) a 30. Sin dato, «—» |
| `orden` | No | Posición en el cuaderno. Sin orden, va detrás, lo más reciente primero |
| `descripcion.es` | Sí | Texto alternativo. Si falta `ca` o `en`, se usa el castellano |
| `foco` | No | `object-position` de CSS. Por defecto `50% 50%` |
| `destacada` | No | Imagen al compartir el enlace (Open Graph). Sin destacada, la más reciente. Las 5 primeras del cuaderno salen en la portada |

> [!TIP]
> Las fotos DJI guardan la posición, la altura relativa y el ángulo de la cámara: `exiftool -n -GPSLatitude -GPSLongitude -RelativeAltitude -GimbalPitchDegree foto.jpg`. Lightroom para iOS borra esos datos al exportar: si los quieres en la web, guarda también el original del dron.

> [!WARNING]
> Pon las fotos siempre en `src/`, nunca en `public/`: lo que hay en `public/` se publica tal cual, con el GPS exacto.

## Estructura

```text
sites/drone/
├── astro.config.mjs        # site, i18n, build.format = 'preserve'
├── wrangler.toml           # Worker "drone" + Custom Domain
├── docs/                   # Diagrama (SVG fuente + PNG)
├── public/                 # favicon y _headers
├── scripts/menorca.mjs     # regenera la costa de Menorca
└── src/
    ├── config.ts           # contacto e indexación
    ├── content.config.ts   # esquema de "vuelos"
    ├── content/vuelos/     # .yaml + .jpg por vuelo
    ├── data/menorca.json   # costa de Menorca simplificada (OSM, ODbL)
    ├── i18n/               # idiomas.ts y textos.ts
    ├── components/         # Inicio, Portada, Cuaderno, Ruta, SobreMi, Contacto, Dron…
    ├── scripts/            # utilidades de anime.js (hélices, contadores, titulares)
    ├── layouts/Base.astro  # <head>, hreflang, Open Graph, preparación del despegue
    ├── lib/                # vuelos y formatos de telemetría
    ├── pages/              # index, ca/, en/, 404 por idioma, robots y sitemap
    └── styles/global.css   # tokens de diseño
```

## Diseño

La web es un vuelo. Las secciones «en el aire» (despegue, cuaderno, ruta) van en `abismo` #061219, como la pantalla del dron. Las secciones «en tierra» (quién vuela, contacto) van en `cal` #f2f3ef. Los colores de acento son tres: el turquesa de las calas de Menorca (`cala` #2fd1c1), el naranja de una baliza de seguridad (`baliza` #ff6b2c) y la piedra de marès (`mares` #d8b27a). Las tipografías:

- **Big Shoulders**, condensada y en mayúsculas, para los titulares.
- **B612**, la tipografía que Airbus diseñó para las pantallas de cabina, para el texto y la telemetría.
- **Newsreader** en cursiva para los nombres de lugar.

## Publicar

Workers Builds despliega cada push a `main` que toque `sites/drone/**`. El Worker `drone` se configura con root directory `/sites/drone/`, build `npm run build` y deploy `npx wrangler deploy`. Los detalles están en [`.agents/skills/deploy-cloudflare/SKILL.md`](../../.agents/skills/deploy-cloudflare/SKILL.md).

> [!NOTE]
> En la UE, un dron con cámara obliga a registrarse como operador aunque pese menos de 250 g, y AESA exige un seguro de responsabilidad civil ([registro de operador](https://www.seguridadaerea.gob.es/es/ambitos/drones/registro-de-operador-de-drones-uas)). Antes de cada vuelo, consulta las zonas geográficas UAS en [ENAIRE Drones](https://drones.enaire.es/).
