import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

// Opacidade das letras ainda não lidas e segundos que o texto leva para alcançar a rolagem.
const APAGADA = 0.16
const SUAVIZACAO = 0.6

/**
 * Os textos [data-leitura] começam apagados e as letras acendem uma a uma conforme a rolagem.
 * As palavras ficam inteiras para a quebra de linha não mudar; o texto original segue no
 * `aria-label` que o SplitText cria para leitores de tela.
 */
export function leitura() {
  for (const texto of document.querySelectorAll('[data-leitura]'))
    SplitText.create(texto, {
      type: 'words,chars',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.chars, {
          opacity: APAGADA,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: texto, start: 'top 85%', end: 'bottom 55%', scrub: SUAVIZACAO },
        })
      },
    })
}
