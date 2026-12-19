import { gsap } from 'gsap'
import { elemento } from '../dom'
import { seletoresAgenda } from '../agenda/seletores'
import { media, stagger, rapida } from './tempos'

/** A8: os horários entram como cartas distribuídas e o escolhido vira. */
export function horarios(signal: AbortSignal) {
  const grupo = elemento(seletoresAgenda.horas)
  const observer = new MutationObserver(() => {
    if (grupo.children.length)
      gsap.from(grupo.children, {
        yPercent: 35,
        opacity: 0,
        stagger,
        duration: media,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
  })
  observer.observe(grupo, { childList: true })
  grupo.addEventListener(
    'change',
    (evento) => {
      const chip = (evento.target as HTMLInputElement).parentElement!
      gsap.fromTo(
        chip,
        { rotationY: -90 },
        { rotationY: 0, duration: rapida, clearProps: 'transform' },
      )
    },
    { signal },
  )
  signal.addEventListener('abort', () => {
    observer.disconnect()
    gsap.killTweensOf(grupo.children)
    gsap.set(grupo.children, { clearProps: 'transform,opacity' })
  })
}
