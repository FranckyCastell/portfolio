// Titulares de sección: las líneas suben desde debajo de su caja, como al despegar.
import { animate, onScroll, splitText, stagger } from 'animejs';
import { reducido } from './movimiento';

export function revelarTitulos(raiz: ParentNode | null): void {
  if (!raiz || reducido) return;
  raiz.querySelectorAll<HTMLElement>('[data-titulo]').forEach((titulo) => {
    const { lines } = splitText(titulo, { lines: { wrap: 'clip' } });
    if (!lines.length) return;
    const subida = animate(lines, {
      y: ['110%', '0%'],
      duration: 1000,
      delay: stagger(110),
      ease: 'outExpo',
      autoplay: false,
    });
    // Se reproduce entero al entrar, aunque el usuario siga bajando deprisa.
    onScroll({ target: titulo, enter: '90% top', repeat: false, onEnter: () => void subida.play() });
  });
}
