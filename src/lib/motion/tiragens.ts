import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { media, intervalo } from './tempos'
export function tiragens(signal: AbortSignal) {
  for (const botao of document.querySelectorAll<HTMLElement>('.disposicao')) {
    const pecas = botao.querySelectorAll('.peca')
    let estado: Flip.FlipState
    botao.addEventListener(
      'antes-dispor',
      () => {
        Flip.killFlipsOf(pecas)
        estado = Flip.getState(pecas)
      },
      { signal },
    )
    botao.addEventListener(
      'dispor',
      () => {
        Flip.from(estado, {
          scale: true,
          duration: media,
          stagger: intervalo,
          ease: 'power3.out',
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
