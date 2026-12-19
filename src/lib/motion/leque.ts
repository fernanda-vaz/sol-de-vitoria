import { gsap } from 'gsap'
import { respiro } from './tempos'
export function leque() {
  const alvo = document.querySelector<HTMLElement>('[data-leque]')!
  const cartas = alvo.querySelectorAll('button')
  gsap.to(alvo.querySelectorAll('[data-giro]'), {
    translate: '0 -3%',
    duration: respiro,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut',
    scrollTrigger: { trigger: alvo, toggleActions: 'play pause resume pause' },
  })
  gsap
    .timeline({
      scrollTrigger: { trigger: alvo, start: 'top 17%', end: 'top -4%', scrub: true },
    })
    .to(cartas, { rotation: 0, yPercent: 14, ease: 'none' })
    .to(cartas[4], { yPercent: -12, ease: 'none' })
    .to(cartas[4].querySelector('[data-giro]'), { '--volta': '180deg', ease: 'none' }, '<')
}
