import { gsap } from 'gsap'
import { elemento } from '../dom'
import { respiro } from './tempos'

/** A2: o leque respira e, ao rolar, fecha em um monte enquanto a carta central sobe e vira. */
export function leque() {
  const alvo = elemento('[data-leque]')
  const cartas = alvo.querySelectorAll('button')
  const central = elemento('[data-angulo="0"]', alvo)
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
    .to(central, { yPercent: -12, ease: 'none' })
    .to(elemento('[data-giro]', central), { '--volta': '180deg', ease: 'none' }, '<')
}
