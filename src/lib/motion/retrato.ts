import { gsap } from 'gsap'
export function retrato() {
  const foto = document.querySelector('#sobre img')!
  gsap.fromTo(
    foto,
    { clipPath: 'inset(20% 26% round var(--radius-carta))' },
    {
      clipPath: 'inset(0% 0% round var(--radius-carta))',
      ease: 'none',
      scrollTrigger: { trigger: foto, start: 'top bottom', end: 'center 60%', scrub: true },
    },
  )
}
