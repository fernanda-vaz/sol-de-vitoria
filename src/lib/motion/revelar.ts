import { gsap } from 'gsap'
import { entrada, stagger } from './tempos'

// Deslocamento inicial, em px, dos itens que entram.
export const SUBIDA = 20

/** Os itens de cada grupo [data-revelar] sobem e aparecem em sequência ao entrar na tela. */
export function revelar() {
  for (const grupo of document.querySelectorAll('[data-revelar]'))
    gsap.from(grupo.children, {
      y: SUBIDA,
      opacity: 0,
      stagger,
      duration: entrada,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: grupo, start: 'top 88%', once: true },
    })
}
