// Utilidades de animación compartidas (anime.js v5).
import { animate, utils, type JSAnimation } from 'animejs';

/** El usuario ha pedido reducir el movimiento: se muestran los estados finales. */
export const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Hace girar las hélices de un dron. Devuelve las animaciones para poder
 * frenarlas (aterrizaje) o pausarlas cuando el dron no está a la vista.
 */
export function girarHelices(raiz: ParentNode, duracion = 260): JSAnimation[] {
  if (reducido) return [];
  return [...raiz.querySelectorAll<SVGGElement>('.helice')].map((h, i) =>
    animate(h, {
      rotate: i % 2 ? '-1turn' : '1turn',
      duration: duracion + i * 7,
      ease: 'linear',
      loop: true,
    }),
  );
}

/** Frena las hélices hasta pararlas, como al apagar los motores. */
export function pararHelices(helices: JSAnimation[], duracion = 1400): void {
  helices.forEach((h) => {
    animate(h, {
      speed: 0,
      duration: duracion,
      ease: 'outQuad',
      onComplete: () => h.pause(),
    });
  });
}

/** Contador numérico en un elemento de texto (altura, velocidad, grados). */
export function contar(
  el: Element | null,
  desde: number,
  hasta: number,
  { duracion = 1200, decimales = 0, relleno = 0, ease = 'outExpo', delay = 0 } = {},
): JSAnimation | undefined {
  if (!el) return;
  const pintar = (v: number) => {
    const n = v.toFixed(decimales);
    const [ent, dec] = n.replace('-', '').split('.');
    el.textContent = `${v < 0 && Number(n) !== 0 ? '−' : ''}${ent.padStart(relleno, '0')}${dec ? '.' + dec : ''}`;
  };
  if (reducido) {
    pintar(hasta);
    return;
  }
  const o = { v: desde };
  pintar(desde);
  return animate(o, { v: hasta, duration: duracion, delay, ease, onUpdate: () => pintar(o.v) });
}

export const $ = utils.$;
