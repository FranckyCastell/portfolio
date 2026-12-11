import { getCollection, type CollectionEntry } from 'astro:content';
import { coordenada } from './formato';
import { datosIdioma, type Idioma } from '../i18n/idiomas';

export type Vuelo = Omit<CollectionEntry<'vuelos'>['data'], 'descripcion'> & {
  id: string;
  /** Número de vuelo en orden cronológico: 001, 002… */
  numero: string;
  /** Ancla HTML de la ficha del vuelo. */
  ancla: string;
  latTexto: string;
  lonTexto: string;
  /** Nombre del país en el idioma de la página. */
  paisNombre: string;
  /** Texto alternativo en el idioma de la página (o en castellano si falta). */
  alt: string;
  /** Idioma del texto alternativo cuando no coincide con el de la página. */
  altIdioma?: string;
};

/** Todos los vuelos en orden cronológico (el orden del cuaderno). */
export async function getVuelos(idioma: Idioma): Promise<Vuelo[]> {
  const paises = new Intl.DisplayNames([datosIdioma[idioma].html], { type: 'region' });
  const entradas = await getCollection('vuelos');
  return entradas
    .sort((a, b) => a.data.fecha.valueOf() - b.data.fecha.valueOf())
    .map((entrada, i) => {
      const { descripcion, ...datos } = entrada.data;
      const numero = String(i + 1).padStart(3, '0');
      const traducida = descripcion[idioma];
      return {
        ...datos,
        id: entrada.id,
        numero,
        ancla: `vuelo-${numero}`,
        latTexto: coordenada(datos.lat, 'lat'),
        lonTexto: coordenada(datos.lon, 'lon'),
        paisNombre: paises.of(datos.pais) ?? datos.pais,
        alt: traducida ?? descripcion.es,
        altIdioma: traducida ? undefined : datosIdioma.es.html,
      };
    });
}

/** La foto de portada: la destacada más reciente o, si no hay, la última. */
export function getPortada(vuelos: Vuelo[]): Vuelo {
  const destacadas = vuelos.filter((v) => v.destacada);
  return (destacadas.at(-1) ?? vuelos.at(-1))!;
}
