import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texto = z.string().min(10);

// Un vuelo = una foto publicada. Cada vuelo es un .yaml en src/content/vuelos/
// con su foto al lado (misma carpeta).
const vuelos = defineCollection({
  loader: glob({ pattern: '*.{yaml,yml}', base: './src/content/vuelos' }),
  schema: ({ image }) =>
    z.object({
      // Lugar y región en su idioma local (no se traducen, como en las cartas).
      lugar: z.string(),
      region: z.string().optional(),
      // Código ISO 3166-1 alfa-2. El nombre del país se traduce solo.
      pais: z.string().regex(/^[A-Z]{2}$/, 'Usa el código ISO de dos letras en mayúsculas, p. ej. ES'),
      fecha: z.coerce.date(),
      lat: z.number().min(-90).max(90),
      lon: z.number().min(-180).max(180),
      // Metros sobre el punto de despegue (RelativeAltitude en los metadatos DJI).
      // Opcional: las fotos exportadas con Lightroom pierden la telemetría del dron, y
      // es mejor no mostrar el dato que inventarlo.
      altura: z.number().min(0).optional(),
      // Inclinación de la cámara en grados (GimbalPitchDegree en los metadatos DJI).
      // −90 = mirando recto hacia abajo, 0 = al horizonte. Opcional, por lo mismo.
      camara: z.number().min(-90).max(30).optional(),
      // Posición en el cuaderno (1 = primera). Sin orden, va detrás por fecha.
      orden: z.number().int().min(1).optional(),
      foto: image(),
      // Texto alternativo: describe lo que se ve. Si falta ca o en, se usa el castellano.
      descripcion: z.object({ es: texto, ca: texto.optional(), en: texto.optional() }),
      // Punto de encuadre cuando la foto se recorta (CSS object-position).
      foco: z.string().default('50% 50%'),
      // La foto que abre la web. Si hay varias, se usa la más reciente.
      destacada: z.boolean().default(false),
      // Ilustración de ejemplo, no un vuelo real. La web lo avisa mientras quede alguna.
      ejemplo: z.boolean().default(false),
    }),
});

export const collections = { vuelos };
