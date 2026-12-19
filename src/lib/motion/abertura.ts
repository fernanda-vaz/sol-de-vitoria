import { gsap } from 'gsap'
import { elemento } from '../dom'
import { rapida, media, lenta, stagger } from './tempos'

const ESCALA_INICIAL = 1.12
// Folga, em segundos, antes de concluir a abertura à força se a animação não avançar.
const FOLGA = 0.5

/**
 * A1: a carta surge de verso no centro da tela, vira e assenta no lugar dela; só então o
 * texto aparece. Toca quando Abertura.astro marcou a página com a classe `abrindo`.
 * `aoTerminar` é chamado quando a carta está em repouso, com ou sem abertura.
 */
export function abertura(aoTerminar: () => void) {
  const raiz = document.documentElement
  if (!raiz.classList.contains('abrindo')) return aoTerminar()
  const viajante = elemento('[data-viajante]')
  const giro = elemento('.carta-giro', viajante)
  const entradas = document.querySelectorAll('[data-entrada]')
  const caixa = viajante.getBoundingClientRect()
  const inclinacao = gsap.getProperty(viajante, 'rotation')
  const limpar = () => gsap.set([viajante, giro, ...entradas], { clearProps: 'all' })
  gsap.set(entradas, { autoAlpha: 0 })
  const linha = gsap
    .timeline({
      onComplete() {
        clearTimeout(limite)
        limpar()
        aoTerminar()
      },
    })
    .fromTo(
      viajante,
      {
        x: innerWidth / 2 - caixa.left - caixa.width / 2,
        y: innerHeight / 2 - caixa.top - caixa.height / 2,
        scale: ESCALA_INICIAL,
        rotation: 0,
        autoAlpha: 0,
      },
      { autoAlpha: 1, duration: rapida * 2 },
    )
    .fromTo(giro, { rotationY: -180 }, { rotationY: 0, duration: lenta, ease: 'power3.inOut' }, '<')
    .to(
      viajante,
      { x: 0, y: 0, scale: 1, rotation: inclinacao, duration: lenta, ease: 'power3.inOut' },
      `-=${media}`,
    )
    .to(entradas, { autoAlpha: 1, duration: media, stagger }, `-=${media}`)
  // O conteúdo não pode depender do relógio da animação: sem avanço, a abertura é concluída.
  const limite = setTimeout(() => linha.progress(1), (linha.duration() + FOLGA) * 1000)
  // Os estados iniciais já estão aplicados em linha; a classe pode sair sem piscar.
  raiz.classList.remove('abrindo')
  return () => {
    clearTimeout(limite)
    linha.kill()
    limpar()
  }
}
