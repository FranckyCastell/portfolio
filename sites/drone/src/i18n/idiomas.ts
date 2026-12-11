// Idiomas de la web. El castellano va en la raíz (/); el resto, con prefijo (/ca/, /en/).

export const idiomas = ['es', 'ca', 'en'] as const;
export type Idioma = (typeof idiomas)[number];
export const idiomaPorDefecto: Idioma = 'es';

export const datosIdioma: Record<Idioma, { nombre: string; corto: string; html: string; og: string }> = {
  es: { nombre: 'Español', corto: 'ES', html: 'es-ES', og: 'es_ES' },
  ca: { nombre: 'Català', corto: 'CA', html: 'ca-ES', og: 'ca_ES' },
  // Inglés británico: es el que más leen los visitantes extranjeros de Menorca.
  en: { nombre: 'English', corto: 'EN', html: 'en-GB', og: 'en_GB' },
};

/** Ruta de la portada en cada idioma: "/", "/ca/", "/en/". */
export function rutaInicio(idioma: Idioma): string {
  return idioma === idiomaPorDefecto ? '/' : `/${idioma}/`;
}
