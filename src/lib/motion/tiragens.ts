import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { ANTES_DISPOR, DISPOR } from '../ui/disposicao'
import { entrada } from './tempos'

// Tempo total, em segundos, distribuído entre as cartas, seja qual for a quantidade.
const ESPALHAR = 0.35

/** A7: as miniaturas voam do monte e montam o desenho da tiragem. */
export function tiragens(signal: AbortSignal) {
  for (const botao of document.querySelectorAll<HTMLElement>('.disposicao')) {
    const pecas = botao.querySelectorAll('.peca')
    let estado: Flip.FlipState
    botao.addEventListener(
      ANTES_DISPOR,
      () => {
        Flip.killFlipsOf(pecas)
        estado = Flip.getState(pecas)
      },
      { signal },
    )
    botao.addEventListener(
      DISPOR,
      () => {
        Flip.from(estado, {
          scale: true,
          duration: entrada,
          stagger: { amount: ESPALHAR },
          ease: 'power3.inOut',
          onComplete: () => {
            gsap.set(pecas, { clearProps: 'transform,rotate,scale,translate' })
          },
        })
      },
      { signal },
    )
    signal.addEventListener('abort', () => Flip.killFlipsOf(pecas))
  }
}
