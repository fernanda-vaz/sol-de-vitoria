import { gsap } from 'gsap'
import { elemento } from '../dom'
// Segundos que a animação leva para alcançar a rolagem; evita trancos.
const SUAVIZACAO = 0.6

export function retrato() {
  const foto = elemento('#sobre img')
  gsap.fromTo(
    foto,
    { clipPath: 'inset(20% 26% round var(--radius-carta))' },
    {
      clipPath: 'inset(0% 0% round var(--radius-carta))',
      ease: 'none',
      scrollTrigger: { trigger: foto, start: 'top bottom', end: 'center 60%', scrub: SUAVIZACAO },
    },
  )
}
