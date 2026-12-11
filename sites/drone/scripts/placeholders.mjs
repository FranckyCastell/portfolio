// Genera imágenes de EJEMPLO (paisajes cenitales ilustrados) para maquetar la web
// mientras no hay fotos reales. Sustitúyelas por tus fotos del DJI Lito 1.
//
// Uso: npm run placeholders
// Salida: src/content/vuelos/<nombre>.jpg

import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const OUT = fileURLToPath(new URL('../src/content/vuelos/', import.meta.url));

// PRNG determinista (mulberry32) para que las imágenes salgan siempre iguales.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tools(seed) {
  const r = rng(seed);
  return {
    r,
    between: (a, b) => a + r() * (b - a),
    int: (a, b) => Math.floor(a + r() * (b - a + 1)),
    pick: (arr) => arr[Math.floor(r() * arr.length)],
    chance: (p) => r() < p,
  };
}

const n = (v) => Math.round(v * 10) / 10;
const pts = (list) => list.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');
const linePath = (list) => 'M' + list.map(([x, y]) => `${n(x)} ${n(y)}`).join(' L');

function wrap(w, h, body, { defs = '', seed = 1, grain = 0.1, relief = 0.18 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
<filter id="grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
<filter id="relieve" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.0022" numOctaves="4" seed="${seed + 7}"/><feColorMatrix type="saturate" values="0"/></filter>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur30"><feGaussianBlur stdDeviation="30"/></filter>
<radialGradient id="luz" cx="32%" cy="28%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity="0.16"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.2"/></radialGradient>
${defs}
</defs>
${body}
<rect width="100%" height="100%" filter="url(#relieve)" opacity="${relief}" style="mix-blend-mode:overlay"/>
<rect width="100%" height="100%" fill="url(#luz)"/>
<rect width="100%" height="100%" filter="url(#grano)" opacity="${grain}" style="mix-blend-mode:overlay"/>
</svg>`;
}

// ---------------------------------------------------------------------------
// Invernaderos (Almería): parcelas blancas con cumbreras, caminos de tierra.
function invernaderos(w, h, seed) {
  const { between, pick, chance } = tools(seed);
  const defs = `
<pattern id="cumbreraV" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="1.6" height="7" fill="#6b655a" opacity=".22"/></pattern>
<pattern id="cumbreraH" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="1.6" fill="#6b655a" opacity=".22"/></pattern>
<pattern id="surco" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="3" fill="#7d6648" opacity=".25"/></pattern>`;
  let b = `<rect width="${w}" height="${h}" fill="#bfa47c"/>`;
  b += `<g transform="rotate(${n(between(-11, -6))} ${w / 2} ${h / 2})">`;
  for (let y = -h * 0.45; y < h * 1.45; ) {
    const rowH = between(110, 250);
    for (let x = -w * 0.45; x < w * 1.45; ) {
      const colW = between(150, 400);
      const road = between(9, 20);
      const cw = colW - road;
      const ch = rowH - road;
      if (chance(0.8)) {
        const base = pick(['#eceae4', '#e3e1da', '#f4f3ef', '#d9d7cf', '#e9e5db', '#cfd2cf']);
        const pat = chance(0.5) ? 'cumbreraV' : 'cumbreraH';
        b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="${base}"/>`;
        b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="url(#${pat})"/>`;
        if (chance(0.5)) {
          const cut = x + cw * between(0.3, 0.7);
          b += `<rect x="${n(cut)}" y="${n(y)}" width="3" height="${n(ch)}" fill="#8f8574" opacity=".5"/>`;
        }
      } else if (chance(0.25)) {
        b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="#d8cfbe"/>`;
        b += `<rect x="${n(x + 10)}" y="${n(y + 10)}" width="${n(cw - 20)}" height="${n(ch - 20)}" fill="#3d6c6f"/>`;
        b += `<rect x="${n(x + 10)}" y="${n(y + 10)}" width="${n(cw - 20)}" height="${n((ch - 20) * 0.35)}" fill="#fff" opacity=".08"/>`;
      } else {
        b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="${pick(['#b39871', '#c1a680', '#a78d69'])}"/>`;
        b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="url(#surco)"/>`;
      }
      x += colW;
    }
    y += rowH;
  }
  b += `</g>`;
  return wrap(w, h, b, { defs, seed, relief: 0.14 });
}

// ---------------------------------------------------------------------------
// Dunas (Erg Chebbi): crestas sinuosas con ladera en sombra y una caravana.
function dunas(w, h, seed) {
  const { between, r } = tools(seed);
  const defs = `
<linearGradient id="arena" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dd9152"/><stop offset="1" stop-color="#b8602d"/></linearGradient>
<linearGradient id="sombra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e2d12" stop-opacity=".62"/><stop offset="1" stop-color="#6e2d12" stop-opacity="0"/></linearGradient>
<linearGradient id="solana" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd2a1" stop-opacity=".38"/><stop offset="1" stop-color="#ffd2a1" stop-opacity="0"/></linearGradient>`;
  let b = `<rect width="${w}" height="${h}" fill="url(#arena)"/>`;
  // Ondulaciones finas del viento
  for (let y = -20; y < h + 20; y += 9) {
    const p = r() * 6.28;
    const line = [];
    for (let x = -20; x <= w + 20; x += 40) line.push([x, y + 4 * Math.sin(x * 0.012 + p) + 2 * Math.sin(x * 0.05 + y)]);
    b += `<path d="${linePath(line)}" fill="none" stroke="#8d4a22" stroke-width="1.2" opacity=".1"/>`;
  }
  let crests = [];
  for (let y0 = -80; y0 < h + 200; y0 += between(150, 240)) {
    const a1 = between(30, 70), f1 = between(0.0015, 0.003), p1 = r() * 6.28;
    const a2 = between(10, 30), f2 = between(0.005, 0.009), p2 = r() * 6.28;
    const crest = [];
    for (let x = -40; x <= w + 40; x += 20) crest.push([x, y0 + a1 * Math.sin(x * f1 + p1) + a2 * Math.sin(x * f2 + p2)]);
    const depth = between(60, 120);
    const below = crest.map(([x, y]) => [x, y + depth * (0.6 + 0.4 * Math.sin(x * 0.004 + p2))]).reverse();
    const above = crest.map(([x, y]) => [x, y - depth * 0.6]).reverse();
    b += `<polygon points="${pts([...crest, ...above])}" fill="url(#solana)"/>`;
    b += `<polygon points="${pts([...crest, ...below])}" fill="url(#sombra)" filter="url(#blur8)"/>`;
    b += `<path d="${linePath(crest)}" fill="none" stroke="#f6c08e" stroke-width="2" opacity=".75"/>`;
    crests.push(crest);
  }
  // Caravana de dromedarios con sombras largas
  const cx = w * 0.42, cy = h * 0.58;
  for (let i = 0; i < 6; i++) {
    const x = cx + i * 34, y = cy + i * 12;
    b += `<ellipse cx="${n(x + 26)}" cy="${n(y + 14)}" rx="30" ry="4" fill="#4a1e0b" opacity=".55" transform="rotate(24 ${n(x + 26)} ${n(y + 14)})"/>`;
    b += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="9" ry="4.5" fill="#5b3420" transform="rotate(20 ${n(x)} ${n(y)})"/>`;
  }
  return wrap(w, h, b, { defs, seed, relief: 0.12 });
}

// ---------------------------------------------------------------------------
// Salinas (Aveiro): estanques rosas, blancos y turquesa con montones de sal.
function salinas(w, h, seed) {
  const { between, pick, chance } = tools(seed);
  const colores = ['#e3a2b0', '#d98aa0', '#eab5bf', '#e2a98f', '#efe9e0', '#f4f0ea', '#86bcb8', '#6aa6a6', '#9fc8c0', '#9a8466', '#4f8a9a', '#c97f98'];
  const defs = `<linearGradient id="brillo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
  let b = `<rect width="${w}" height="${h}" fill="#cbbd9f"/>`;
  b += `<g transform="rotate(${n(between(-4, 4))} ${w / 2} ${h / 2})">`;
  for (let y = -h * 0.2; y < h * 1.2; ) {
    const rowH = between(150, 280);
    for (let x = -w * 0.2; x < w * 1.2; ) {
      const colW = between(170, 430);
      const dike = between(10, 18);
      const cw = colW - dike, ch = rowH - dike;
      const c = pick(colores);
      b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="${c}"/>`;
      b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="${n(ch)}" fill="url(#brillo)"/>`;
      b += `<rect x="${n(x)}" y="${n(y)}" width="${n(cw)}" height="5" fill="#000" opacity=".12"/>`;
      if ((c === '#efe9e0' || c === '#f4f0ea') && chance(0.7)) {
        const k = Math.floor(cw / 46);
        for (let i = 0; i < k; i++) {
          const sx = x + 24 + i * 46, sy = y + ch / 2;
          b += `<ellipse cx="${n(sx + 10)}" cy="${n(sy + 9)}" rx="17" ry="12" fill="#6f6553" opacity=".35"/>`;
          b += `<circle cx="${n(sx)}" cy="${n(sy)}" r="15" fill="#fbfaf7"/>`;
        }
      }
      x += colW;
    }
    y += rowH;
  }
  b += `</g>`;
  // Canal de agua que cruza
  b += `<path d="M -50 ${n(h * 0.72)} C ${n(w * 0.3)} ${n(h * 0.66)}, ${n(w * 0.6)} ${n(h * 0.8)}, ${w + 50} ${n(h * 0.7)}" fill="none" stroke="#2f6474" stroke-width="38"/>`;
  b += `<path d="M -50 ${n(h * 0.72)} C ${n(w * 0.3)} ${n(h * 0.66)}, ${n(w * 0.6)} ${n(h * 0.8)}, ${w + 50} ${n(h * 0.7)}" fill="none" stroke="#5d93a0" stroke-width="12" opacity=".5"/>`;
  return wrap(w, h, b, { defs, seed, relief: 0.14 });
}

// ---------------------------------------------------------------------------
// Lavanda (Valensole): hileras de matas moradas, trigo y una casa de campo.
function lavanda(w, h, seed) {
  const { between, r } = tools(seed);
  const defs = `
<pattern id="matas" width="34" height="62" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="34" height="62" fill="#7d6a4b"/><circle cx="21" cy="35" r="21" fill="#3b2c4f" opacity=".45"/><circle cx="17" cy="31" r="21" fill="#6d4f99"/><circle cx="13" cy="26" r="10" fill="#9479c2" opacity=".7"/></pattern>
<pattern id="matas2" width="32" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(-58)"><rect width="32" height="60" fill="#6f6045"/><circle cx="20" cy="34" r="20" fill="#3b2c4f" opacity=".45"/><circle cx="16" cy="30" r="20" fill="#7b5aa8"/><circle cx="12" cy="25" r="9.5" fill="#a58bd0" opacity=".65"/></pattern>
<pattern id="trigo" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><rect width="18" height="18" fill="#d6b865"/><rect width="18" height="4" fill="#b8963f" opacity=".35"/></pattern>`;
  const y1l = h * 0.64, y1r = h * 0.43;
  const x2t = w * 0.7, x2b = w * 0.56;
  // Intersección de las dos carreteras (iteración de punto fijo, converge rápido)
  const line1 = (x) => y1l + (y1r - y1l) * (x / w);
  const line2 = (y) => x2t + (x2b - x2t) * (y / h);
  let ix = x2t, iy = 0;
  for (let k = 0; k < 20; k++) { iy = line1(ix); ix = line2(iy); }
  const I = [ix, iy];
  const TL = [[0, 0], [x2t, 0], I, [0, y1l]];
  const TR = [[x2t, 0], [w, 0], [w, y1r], I];
  const BR = [I, [w, y1r], [w, h], [x2b, h]];
  const BL = [[0, y1l], I, [x2b, h], [0, h]];
  let b = `<rect width="${w}" height="${h}" fill="#8a7a55"/>`;
  b += `<polygon points="${pts(TL)}" fill="url(#matas)"/>`;
  b += `<polygon points="${pts(TR)}" fill="url(#trigo)"/>`;
  b += `<polygon points="${pts(BR)}" fill="url(#matas2)"/>`;
  b += `<polygon points="${pts(BL)}" fill="url(#matas)"/>`;
  const road = (a, c) => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(c[0])}" y2="${n(c[1])}" stroke="#a8946c" stroke-width="30"/><line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(c[0])}" y2="${n(c[1])}" stroke="#dcc7a0" stroke-width="22"/>`;
  b += road([0, y1l], [w, y1r]);
  b += road([x2t, 0], [x2b, h]);
  // Árboles en el cruce
  for (let i = 0; i < 14; i++) {
    const x = I[0] + between(60, 260), y = I[1] + between(40, 200);
    const rr = between(16, 30);
    b += `<circle cx="${n(x + rr * 0.7)}" cy="${n(y + rr * 0.5)}" r="${n(rr)}" fill="#2a2416" opacity=".5"/>`;
    b += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="${r() > 0.5 ? '#3c5228' : '#4a6131'}"/>`;
    b += `<circle cx="${n(x - rr * 0.3)}" cy="${n(y - rr * 0.3)}" r="${n(rr * 0.5)}" fill="#6c8a45" opacity=".6"/>`;
  }
  // Casa con tejado a dos aguas
  const hx = I[0] + 90, hy = I[1] - 170;
  b += `<g transform="rotate(-12 ${n(hx)} ${n(hy)})">`;
  b += `<rect x="${n(hx + 14)}" y="${n(hy + 12)}" width="96" height="62" fill="#2a2416" opacity=".45"/>`;
  b += `<rect x="${n(hx)}" y="${n(hy)}" width="96" height="31" fill="#c4704f"/><rect x="${n(hx)}" y="${n(hy + 31)}" width="96" height="31" fill="#a85a3e"/>`;
  b += `</g>`;
  return wrap(w, h, b, { defs, seed, relief: 0.16 });
}

// ---------------------------------------------------------------------------
// Costa (Milos): roca volcánica blanca, agua turquesa y una barca "flotando".
function costa(w, h, seed) {
  const { between, r } = tools(seed);
  const p = [r() * 6.28, r() * 6.28, r() * 6.28];
  const shore = (y) => w * 0.5 - y * 0.12 + 90 * Math.sin(y * 0.003 + p[0]) + 40 * Math.sin(y * 0.011 + p[1]) + 8 * Math.sin(y * 0.031 + p[2]) + 5 * Math.sin(y * 0.077 + p[0]);
  const ys = [];
  for (let y = -20; y <= h + 20; y += 10) ys.push(y);
  const shoreline = ys.map((y) => [shore(y), y]);
  const offset = (d) => ys.map((y) => [shore(y) + d, y]);
  const defs = `
<linearGradient id="mar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a8aa3"/><stop offset="1" stop-color="#114f6e"/></linearGradient>
<linearGradient id="bajio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9ae3d6"/><stop offset=".45" stop-color="#4fb7bd" stop-opacity=".7"/><stop offset="1" stop-color="#2a8aa3" stop-opacity="0"/></linearGradient>`;
  let b = `<rect width="${w}" height="${h}" fill="url(#mar)"/>`;
  b += `<polygon points="${pts([...shoreline, ...offset(between(380, 520)).reverse()])}" fill="url(#bajio)"/>`;
  // Fondo marino con manchas de posidonia
  for (let i = 0; i < 24; i++) {
    const y = between(0, h), x = shore(y) + between(200, 900);
    b += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(between(40, 140))}" ry="${n(between(20, 70))}" fill="#0f3b4a" opacity=".22" filter="url(#blur8)"/>`;
  }
  // Sombra de la roca sobre el agua
  b += `<path d="${linePath(offset(14))}" fill="none" stroke="#0b3545" stroke-width="34" opacity=".35" filter="url(#blur8)"/>`;
  // Tierra
  b += `<polygon points="${pts([[-20, -20], ...shoreline, [-20, h + 20]])}" fill="#e9e5dc"/>`;
  for (let d = -20; d > -w; d -= between(14, 34)) {
    b += `<path d="${linePath(ys.map((y) => [shore(y) + d + 18 * Math.sin(y * 0.02 + d), y]))}" fill="none" stroke="#bdb6a8" stroke-width="${n(between(1.5, 4))}" opacity=".55"/>`;
  }
  for (let i = 0; i < 40; i++) {
    const y = between(0, h), x = shore(y) - between(40, 900);
    b += `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(between(6, 26))}" ry="${n(between(4, 14))}" fill="#7f7a70" opacity=".5"/>`;
  }
  // Espuma
  [[6, 3.5, 0.75], [22, 2.2, 0.45], [44, 1.6, 0.25]].forEach(([d, sw, op]) => {
    b += `<path d="${linePath(offset(d))}" fill="none" stroke="#fff" stroke-width="${sw}" opacity="${op}" stroke-dasharray="60 14 20 9"/>`;
  });
  // Barca con su sombra en el fondo y estela
  const bx = w * 0.8, by = h * 0.32;
  b += `<g transform="rotate(-62 ${n(bx)} ${n(by)})">`;
  b += `<path d="M ${n(bx - 30)} ${n(by - 2)} L ${n(bx - 260)} ${n(by - 60)} M ${n(bx - 30)} ${n(by + 2)} L ${n(bx - 260)} ${n(by + 60)}" stroke="#e9fbfb" stroke-width="3" opacity=".45" fill="none"/>`;
  b += `<ellipse cx="${n(bx + 26)}" cy="${n(by + 30)}" rx="34" ry="11" fill="#062a38" opacity=".55" filter="url(#blur8)"/>`;
  b += `<ellipse cx="${n(bx)}" cy="${n(by)}" rx="34" ry="11" fill="#fbfbf8"/><ellipse cx="${n(bx + 4)}" cy="${n(by)}" rx="14" ry="6" fill="#d6573a"/>`;
  b += `</g>`;
  return wrap(w, h, b, { defs, seed, relief: 0.1 });
}

// ---------------------------------------------------------------------------
// Río trenzado (Islandia): canales lechosos sobre arena volcánica negra.
function rioTrenzado(w, h, seed) {
  const { between, pick, r } = tools(seed);
  let b = `<rect width="${w}" height="${h}" fill="#383b3d"/>`;
  for (let i = 0; i < 30; i++) {
    b += `<ellipse cx="${n(between(0, w))}" cy="${n(between(0, h))}" rx="${n(between(150, 500))}" ry="${n(between(80, 260))}" fill="${pick(['#474a4a', '#2e3133', '#3f4240'])}" opacity=".6" filter="url(#blur30)"/>`;
  }
  for (let i = 0; i < 9; i++) {
    const cx = pick([between(0, w * 0.25), between(w * 0.75, w)]);
    b += `<ellipse cx="${n(cx)}" cy="${n(between(0, h))}" rx="${n(between(120, 300))}" ry="${n(between(80, 200))}" fill="#6a7a41" opacity=".55" filter="url(#blur30)"/>`;
  }
  // Eje del cauce y su normal (dirección aproximada de la llanura aluvial)
  const base = (t) => [w * (-0.08 + 1.16 * t), h * (0.12 + 0.72 * t) + 150 * Math.sin(t * 3.1 + 1)];
  const nx = -0.43, ny = 0.9;
  const eje = [];
  for (let t = -0.1; t <= 1.1; t += 0.01) eje.push(base(t));
  // Lecho de grava, más claro que la arena negra
  b += `<path d="${linePath(eje)}" fill="none" stroke="#666862" stroke-width="640" opacity=".55" filter="url(#blur30)"/>`;
  b += `<path d="${linePath(eje)}" fill="none" stroke="#7a7c74" stroke-width="420" opacity=".35" filter="url(#blur30)"/>`;
  for (let k = 0; k < 20; k++) {
    const principal = k < 3;
    const off = between(-220, 220);
    const f1 = between(0.7, 2), f2 = between(2.4, 4.6), ph1 = r() * 6.28, ph2 = r() * 6.28;
    const a1 = between(50, 150), a2 = between(10, 35);
    const t0 = principal ? -0.1 : between(-0.1, 0.45);
    const t1 = principal ? 1.1 : between(t0 + 0.25, 1.1);
    const path = [];
    for (let t = t0; t <= t1; t += 0.006) {
      const [x, y] = base(t);
      const o = off + a1 * Math.sin(t * f1 * 6.28 + ph1) + a2 * Math.sin(t * f2 * 6.28 + ph2);
      path.push([x + nx * o, y + ny * o]);
    }
    const wd = principal ? between(26, 48) : between(4, 22);
    b += `<path d="${linePath(path)}" fill="none" stroke="#4b504e" stroke-width="${n(wd + 12)}" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>`;
    b += `<path d="${linePath(path)}" fill="none" stroke="${pick(['#8fb9b8', '#a9c9c3', '#6e9ea6', '#b9d3cd', '#7fb0b2'])}" stroke-width="${n(wd)}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  }
  return wrap(w, h, b, { seed, relief: 0.2 });
}

// ---------------------------------------------------------------------------
// Bosque en otoño (Laponia, ruska): copas de abedul y abeto junto a un lago.
function bosque(w, h, seed) {
  const { between, r } = tools(seed);
  const lx = w * 0.7, ly = h * 0.62, lr = 330;
  const lp = [r() * 6.28, r() * 6.28];
  const lakeR = (a) => lr + 60 * Math.sin(a * 3 + lp[0]) + 30 * Math.sin(a * 7 + lp[1]);
  const lake = [];
  for (let a = 0; a < Math.PI * 2; a += 0.05) lake.push([lx + Math.cos(a) * lakeR(a) * 1.3, ly + Math.sin(a) * lakeR(a)]);
  const inLake = (x, y) => {
    const a = Math.atan2(y - ly, (x - lx) / 1.3);
    const d = Math.hypot((x - lx) / 1.3, y - ly);
    return d < lakeR((a + Math.PI * 2) % (Math.PI * 2)) + 14;
  };
  const road = (x) => h * 0.2 + x * 0.18 + 60 * Math.sin(x * 0.003);
  const defs = `<radialGradient id="lago" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#3f6b80"/><stop offset="1" stop-color="#16303d"/></radialGradient>`;
  let b = `<rect width="${w}" height="${h}" fill="#37362a"/>`;
  b += `<polygon points="${pts(lake.map(([x, y]) => [lx + (x - lx) * 1.04, ly + (y - ly) * 1.04]))}" fill="#4d4a36"/>`;
  b += `<polygon points="${pts(lake)}" fill="url(#lago)"/>`;
  const roadPts = [];
  for (let x = -20; x <= w + 20; x += 20) roadPts.push([x, road(x)]);
  b += `<path d="${linePath(roadPts)}" fill="none" stroke="#8b7b5d" stroke-width="16"/>`;
  let shadows = '', crowns = '';
  const step = 21;
  for (let gy = -1; gy < h / step + 1; gy++) {
    for (let gx = -1; gx < w / step + 1; gx++) {
      const x = gx * step + between(-8, 8), y = gy * step + between(-8, 8);
      if (inLake(x, y) || Math.abs(y - road(x)) < 18) continue;
      const v = Math.sin(x * 0.0035 + 1.3) * Math.cos(y * 0.0042 - 0.7) + between(-0.45, 0.45);
      const rr = between(6, 13);
      let c;
      if (v < -0.15) c = r() > 0.3 ? '#22392a' : '#2d4632';
      else if (v < 0.3) c = r() > 0.5 ? '#d9a12a' : '#e8b83a';
      else c = r() > 0.5 ? '#c9622a' : '#a83a22';
      shadows += `<circle cx="${n(x + 5)}" cy="${n(y + 4)}" r="${n(rr)}" fill="#14140e" opacity=".6"/>`;
      crowns += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rr)}" fill="${c}"/>`;
      if (v >= -0.15) crowns += `<circle cx="${n(x - rr * 0.3)}" cy="${n(y - rr * 0.3)}" r="${n(rr * 0.5)}" fill="#fff" opacity=".14"/>`;
    }
  }
  b += shadows + crowns;
  return wrap(w, h, b, { defs, seed, relief: 0.12 });
}

// ---------------------------------------------------------------------------
// Arrozales en terraza (Bali): bancales curvos, agua y palmeras.
function arrozales(w, h, seed) {
  const { between, pick, r } = tools(seed);
  const defs = `
<pattern id="plantel" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><circle cx="4.5" cy="4.5" r="1.6" fill="#3f6a25" opacity=".55"/></pattern>
<linearGradient id="agua" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9d0c4"/><stop offset="1" stop-color="#7f9f94"/></linearGradient>`;
  const p0 = r() * 6.28, q0 = r() * 6.28;
  const curves = [];
  for (let k = -2, y = -120; y < h + 160; k++) {
    const sp = between(64, 118);
    y += sp;
    const c = [];
    for (let x = -20; x <= w + 20; x += 20) c.push([x, y + 120 * Math.sin(x * 0.0022 + p0 + k * 0.12) + 34 * Math.sin(x * 0.0065 + q0 + k * 0.3)]);
    curves.push(c);
  }
  let b = `<rect width="${w}" height="${h}" fill="#5c8a35"/>`;
  for (let i = 0; i < curves.length - 1; i++) {
    const poly = [...curves[i], ...[...curves[i + 1]].reverse()];
    const water = r() < 0.28;
    b += `<polygon points="${pts(poly)}" fill="${water ? 'url(#agua)' : pick(['#6f9a3a', '#8fb34a', '#5c8a35', '#7ea841', '#a3c25a'])}"/>`;
    if (!water) b += `<polygon points="${pts(poly)}" fill="url(#plantel)"/>`;
  }
  curves.forEach((c) => {
    b += `<path d="${linePath(c)}" fill="none" stroke="#344c22" stroke-width="4"/>`;
    b += `<path d="${linePath(c.map(([x, y]) => [x, y + 4]))}" fill="none" stroke="#c4d886" stroke-width="1.4" opacity=".7"/>`;
  });
  // Palmeras vistas desde arriba
  const palm = (x, y, s) => {
    let g = '';
    const fronds = 11;
    for (const [dx, dy, col, op] of [[s * 0.5, s * 0.35, '#1d2a12', 0.45], [0, 0, '#3d6a26', 1]]) {
      for (let i = 0; i < fronds; i++) {
        const a = (i / fronds) * 360 + between(-8, 8);
        const L = s * between(0.85, 1.1);
        g += `<path d="M 0 0 Q ${n(L * 0.5)} ${n(-s * 0.16)} ${n(L)} 0 Q ${n(L * 0.5)} ${n(s * 0.16)} 0 0" fill="${col}" opacity="${op}" transform="translate(${n(x + dx)} ${n(y + dy)}) rotate(${n(a)})"/>`;
      }
    }
    g += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(s * 0.09)}" fill="#6b5233"/>`;
    return g;
  };
  const ridge = curves[Math.floor(curves.length * 0.45)];
  for (let i = 0; i < 8; i++) {
    const [x, y] = ridge[Math.floor(between(2, ridge.length - 2))];
    b += palm(x, y - between(0, 30), between(50, 78));
  }
  return wrap(w, h, b, { defs, seed, relief: 0.14 });
}

// ---------------------------------------------------------------------------
// Campos (Tierra de Campos): mosaico de parcelas, un pívot de riego y una carretera.
function campos(w, h, seed) {
  const { between, pick, chance } = tools(seed);
  const baseAng = between(-0.35, -0.2);
  const area = (p) => Math.abs(p.reduce((s, [x, y], i) => { const [x2, y2] = p[(i + 1) % p.length]; return s + x * y2 - x2 * y; }, 0)) / 2;
  const centroid = (p) => p.reduce(([sx, sy], [x, y]) => [sx + x / p.length, sy + y / p.length], [0, 0]);
  const split = (poly, p, ang) => {
    const d = [Math.cos(ang), Math.sin(ang)];
    const side = (q) => (q[0] - p[0]) * d[1] - (q[1] - p[1]) * d[0];
    const A = [], B = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], c = poly[(i + 1) % poly.length];
      const sa = side(a), sc = side(c);
      if (sa >= 0) A.push(a);
      if (sa <= 0) B.push(a);
      if ((sa > 0 && sc < 0) || (sa < 0 && sc > 0)) {
        const t = sa / (sa - sc);
        const q = [a[0] + t * (c[0] - a[0]), a[1] + t * (c[1] - a[1])];
        A.push(q); B.push(q);
      }
    }
    return [A, B];
  };
  const extent = (poly, ang) => {
    const d = [Math.cos(ang), Math.sin(ang)];
    const proj = poly.map(([x, y]) => x * d[0] + y * d[1]);
    return Math.max(...proj) - Math.min(...proj);
  };
  const leaves = [];
  const sub = (poly, depth) => {
    if (poly.length < 3) return;
    if (area(poly) < between(70000, 380000) || depth > 10) { leaves.push(poly); return; }
    const along = extent(poly, baseAng) > extent(poly, baseAng + Math.PI / 2);
    const cutAng = (along ? baseAng + Math.PI / 2 : baseAng) + between(-0.07, 0.07);
    const c = centroid(poly);
    const shift = between(-0.2, 0.2) * Math.max(extent(poly, baseAng), extent(poly, baseAng + Math.PI / 2));
    const dir = along ? baseAng : baseAng + Math.PI / 2;
    const p = [c[0] + Math.cos(dir) * shift, c[1] + Math.sin(dir) * shift];
    const [A, B] = split(poly, p, cutAng);
    sub(A, depth + 1); sub(B, depth + 1);
  };
  sub([[-100, -100], [w + 100, -100], [w + 100, h + 100], [-100, h + 100]], 0);
  const deg = (baseAng * 180) / Math.PI;
  const defs = `
<pattern id="lineasA" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(${n(deg)})"><rect width="14" height="3" fill="#000" opacity=".08"/></pattern>
<pattern id="lineasB" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(${n(deg + 90)})"><rect width="14" height="3" fill="#000" opacity=".08"/></pattern>
<pattern id="rodadas" width="160" height="160" patternUnits="userSpaceOnUse" patternTransform="rotate(${n(deg)})"><rect width="160" height="2" y="60" fill="#fff" opacity=".18"/><rect width="160" height="2" y="70" fill="#fff" opacity=".18"/></pattern>`;
  const colores = ['#7c9443', '#93a64f', '#d6b55a', '#ccb06a', '#a9805a', '#b88d61', '#c4b48e', '#e2c63a', '#86a04a', '#d9c07a'];
  let b = `<rect width="${w}" height="${h}" fill="#b9aa82"/>`;
  leaves.forEach((poly) => {
    const c = pick(colores);
    b += `<polygon points="${pts(poly)}" fill="${c}" stroke="#b5a57d" stroke-width="5" stroke-linejoin="round"/>`;
    b += `<polygon points="${pts(poly)}" fill="url(#${chance(0.5) ? 'lineasA' : 'lineasB'})"/>`;
    if (chance(0.4)) b += `<polygon points="${pts(poly)}" fill="url(#rodadas)"/>`;
  });
  // Pívot de riego
  const px = w * 0.3, py = h * 0.62, pr = 250;
  b += `<circle cx="${n(px)}" cy="${n(py)}" r="${pr + 6}" fill="#b5a57d"/><circle cx="${n(px)}" cy="${n(py)}" r="${pr}" fill="#5f8a36"/>`;
  for (let k = 30; k < pr; k += 22) b += `<circle cx="${n(px)}" cy="${n(py)}" r="${k}" fill="none" stroke="#4b7029" stroke-width="2" opacity=".5"/>`;
  b += `<line x1="${n(px)}" y1="${n(py)}" x2="${n(px + pr * 0.94)}" y2="${n(py - pr * 0.34)}" stroke="#e8e6df" stroke-width="3"/>`;
  // Carretera
  const rd = `M -40 ${n(h * 0.3)} C ${n(w * 0.35)} ${n(h * 0.2)}, ${n(w * 0.55)} ${n(h * 0.55)}, ${w + 40} ${n(h * 0.42)}`;
  b += `<path d="${rd}" fill="none" stroke="#e6e1d4" stroke-width="22"/><path d="${rd}" fill="none" stroke="#6c6a64" stroke-width="16"/><path d="${rd}" fill="none" stroke="#f2efe6" stroke-width="1.5" stroke-dasharray="26 22"/>`;
  return wrap(w, h, b, { defs, seed, relief: 0.15 });
}

// ---------------------------------------------------------------------------
const L = [2400, 1800];
const P = [1800, 2400];

const jobs = [
  ['almeria-invernaderos', invernaderos, L, 11],
  ['erg-chebbi-dunas', dunas, P, 23],
  ['aveiro-salinas', salinas, L, 37],
  ['valensole-lavanda', lavanda, L, 41],
  ['milos-costa', costa, L, 53],
  ['islandia-rio', rioTrenzado, L, 67],
  ['laponia-ruska', bosque, L, 71],
  ['bali-arrozales', arrozales, P, 83],
  ['tierra-de-campos', campos, L, 97],
];

const only = process.argv.slice(2);
for (const [name, fn, [w, h], seed] of jobs) {
  if (only.length && !only.includes(name)) continue;
  const svg = fn(w, h, seed);
  const file = path.join(OUT, `${name}.jpg`);
  await sharp(Buffer.from(svg)).jpeg({ quality: 84, mozjpeg: true }).toFile(file);
  console.log(`✓ ${path.relative(process.cwd(), file)}`);
}
