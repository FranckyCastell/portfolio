// Formatos "de carta aeronáutica" para la telemetría de cada foto.

/**
 * Coordenada en grados y minutos, estilo aeronáutico: N36°43' W002°11'.
 * Se redondea al minuto (≈1,8 km) para no publicar el punto exacto de despegue.
 * Los hemisferios usan la convención OACI (N/S/E/W) en todos los idiomas.
 */
export function coordenada(valor: number, eje: 'lat' | 'lon'): string {
  const hemisferio = eje === 'lat' ? (valor >= 0 ? 'N' : 'S') : valor >= 0 ? 'E' : 'W';
  const abs = Math.abs(valor);
  let grados = Math.floor(abs);
  let minutos = Math.round((abs - grados) * 60);
  if (minutos === 60) {
    grados += 1;
    minutos = 0;
  }
  const g = String(grados).padStart(eje === 'lat' ? 2 : 3, '0');
  return `${hemisferio}${g}°${String(minutos).padStart(2, '0')}'`;
}

const dos = (n: number) => String(n).padStart(2, '0');

/** 08.07.2025 (en UTC, para que la fecha del YAML no se desplace por zona horaria). */
export function fechaCorta(fecha: Date): string {
  return `${dos(fecha.getUTCDate())}.${dos(fecha.getUTCMonth() + 1)}.${fecha.getUTCFullYear()}`;
}

/** "jul 2025": mes abreviado sin punto + año, en el idioma indicado (etiqueta BCP 47). */
export function mesAnio(fecha: Date, locale: string): string {
  const mes = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    .format(fecha)
    .replace('.', '');
  return `${mes} ${fecha.getUTCFullYear()}`;
}

/** Fecha ISO (AAAA-MM-DD) para el atributo datetime. */
export function fechaISO(fecha: Date): string {
  return fecha.toISOString().slice(0, 10);
}
