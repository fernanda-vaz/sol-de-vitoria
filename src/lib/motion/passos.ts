import { gsap } from 'gsap'
import { elemento } from '../dom'
import { SUBIDA } from './revelar'
import { entrada } from './tempos'

// Segundos que a linha leva para alcançar a rolagem; evita trancos.
const SUAVIZACAO = 0.6

/** Como funciona: a linha dourada desce com a rolagem e cada passo aparece quando ela chega. */
export function passos() {
  const lista = elemento('[data-passos]')
  gsap.from(elemento('.passos-linha', lista), {
    scaleY: 0,
    ease: 'none',
    scrollTrigger: { trigger: lista, start: 'top 75%', end: 'bottom 65%', scrub: SUAVIZACAO },
  })
  for (const passo of lista.querySelectorAll('li'))
    gsap.from(passo, {
      y: SUBIDA,
      opacity: 0,
      duration: entrada,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: passo, start: 'top 82%', once: true },
    })
}
