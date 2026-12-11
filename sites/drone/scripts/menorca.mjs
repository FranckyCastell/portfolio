// Genera src/data/menorca.json: la costa de Menorca simplificada para dibujarla en la web.
//
// Fuente: relación 6076061 de OpenStreetMap (place=island, name=Menorca), vía Overpass API.
// Licencia de los datos: ODbL. La web lo atribuye en el pie del mapa.
//
// Uso: npm run menorca            (descarga de Overpass)
//      npm run menorca -- ruta.json   (usa un JSON de Overpass ya descargado)

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { geoArea } from 'd3-geo';

const SALIDA = fileURLToPath(new URL('../src/data/menorca.json', import.meta.url));
const CONSULTA = '[out:json][timeout:90];relation(6076061);out geom;';
// Tolerancia de simplificación en metros: por debajo de ~1 px con la isla a 1200 px de ancho.
const TOLERANCIA_M = 50;

async function descargar() {
  const res = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'User-Agent': 'cota120-build/1.0 (mydrone.francastell.com)' },
    body: new URLSearchParams({ data: CONSULTA }),
  });
  if (!res.ok) throw new Error(`Overpass respondió ${res.status}`);
  return res.json();
}

const origen = process.argv[2];
const osm = origen ? JSON.parse(fs.readFileSync(origen, 'utf8')) : await descargar();
const relacion = osm.elements.find((e) => e.type === 'relation' && e.id === 6076061);
if (!relacion) throw new Error('No se ha encontrado la relación 6076061 (Menorca)');

// 1. Une los tramos (ways) del contorno exterior en anillos cerrados. La relación puede
//    incluir algún islote: se queda el anillo más grande (la isla principal).
const tramos = relacion.members
  .filter((m) => m.type === 'way' && m.role === 'outer' && m.geometry?.length)
  .map((m) => m.geometry.map((p) => [p.lon, p.lat]));
const clave = ([x, y]) => `${x.toFixed(7)},${y.toFixed(7)}`;
const anillos = [];
while (tramos.length) {
  const anillo = [...tramos.shift()];
  while (clave(anillo[0]) !== clave(anillo.at(-1))) {
    const fin = clave(anillo.at(-1));
    const i = tramos.findIndex((t) => clave(t[0]) === fin || clave(t.at(-1)) === fin);
    if (i === -1) throw new Error(`Contorno abierto: quedan ${tramos.length} tramos sin unir`);
    const [t] = tramos.splice(i, 1);
    anillo.push(...(clave(t[0]) === fin ? t : t.reverse()).slice(1));
  }
  anillos.push(anillo);
}
const anillo = anillos.sort((a, b) => b.length - a.length)[0];
console.log(`${anillos.length} anillo(s); se usa el de ${anillo.length} puntos`);

// 2. Douglas-Peucker en un plano local (metros), suficiente para una isla de 50 km.
const lat0 = (anillo.reduce((s, p) => s + p[1], 0) / anillo.length) * (Math.PI / 180);
const aMetros = ([lon, lat]) => [lon * 111320 * Math.cos(lat0), lat * 110540];
const plano = anillo.map(aMetros);
function distancia(p, a, b) {
  const [x, y] = p, [x1, y1] = a, [x2, y2] = b;
  const dx = x2 - x1, dy = y2 - y1;
  const l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / l)) : 0;
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
}
const conservar = new Uint8Array(plano.length);
conservar[0] = conservar[plano.length - 1] = 1;
const pila = [[0, plano.length - 1]];
while (pila.length) {
  const [a, b] = pila.pop();
  let max = 0, idx = -1;
  for (let i = a + 1; i < b; i++) {
    const d = distancia(plano[i], plano[a], plano[b]);
    if (d > max) (max = d), (idx = i);
  }
  if (max > TOLERANCIA_M) {
    conservar[idx] = 1;
    pila.push([a, idx], [idx, b]);
  }
}
let simplificado = anillo.filter((_, i) => conservar[i]).map(([x, y]) => [+x.toFixed(5), +y.toFixed(5)]);

// 3. d3-geo espera el anillo exterior en sentido horario; si no, rellenaría todo el globo.
const poligono = { type: 'Polygon', coordinates: [simplificado] };
if (geoArea(poligono) > 2 * Math.PI) simplificado = simplificado.reverse();

const salida = {
  type: 'Feature',
  properties: {
    nombre: 'Menorca',
    fuente: 'OpenStreetMap, relación 6076061',
    licencia: 'ODbL 1.0 · © colaboradores de OpenStreetMap',
    puntosOriginales: anillo.length,
    toleranciaMetros: TOLERANCIA_M,
  },
  geometry: { type: 'Polygon', coordinates: [simplificado] },
};
fs.mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
fs.writeFileSync(SALIDA, JSON.stringify(salida));
console.log(`✓ ${anillo.length} → ${simplificado.length} puntos · ${(fs.statSync(SALIDA).size / 1024).toFixed(1)} KB`);
