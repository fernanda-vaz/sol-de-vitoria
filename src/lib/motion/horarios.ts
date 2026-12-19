import { gsap } from 'gsap'
import { elemento } from '../dom'
import { seletoresAgenda } from '../agenda/seletores'
import { media } from './tempos'

// Deslocamento inicial, em px, e tempo total, em segundos, distribuído entre os horários.
const SUBIDA = 10
const ESPALHAR = 0.3

/** A8: os horários do dia surgem em sequência. A seleção muda de cor pela transição do CSS. */
export function horarios(signal: AbortSignal) {
  const grupo = elemento(seletoresAgenda.horas)
  const observer = new MutationObserver(() => {
    if (grupo.children.length)
      gsap.from(grupo.children, {
        y: SUBIDA,
        opacity: 0,
        stagger: { amount: ESPALHAR },
        duration: media,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
  })
  observer.observe(grupo, { childList: true })
  signal.addEventListener('abort', () => {
    observer.disconnect()
    gsap.killTweensOf(grupo.children)
    gsap.set(grupo.children, { clearProps: 'transform,opacity' })
  })
}
