import { gsap } from 'gsap'
import { elemento } from '../dom'

// Inclinação máxima, em graus, com que a carta acompanha o ponteiro.
const INCLINACAO_PONTEIRO = 6
// Fração da rolagem em que o monte começa a abrir em leque.
const INICIO_LEQUE = 0.45
// Segundos que a carta leva para alcançar a rolagem; evita trancos.
const SUAVIZACAO = 0.5

/**
 * A2: a carta do hero acompanha a rolagem, dá uma volta completa e pousa sobre o monte,
 * que se abre em leque. Ao chegar, a carta do próprio leque assume o lugar dela.
 */
export function viagem(signal: AbortSignal) {
  const viajante = elemento('[data-viajante]')
  const carta = elemento('.carta', viajante)
  const giro = elemento('.carta-giro', viajante)
  const leque = elemento('[data-leque]')
  const destino = elemento('[data-carta="sol"]', leque)
  const outras = [...leque.querySelectorAll('button')].filter((botao) => botao !== destino)

  /** Deslocamento e escala que levam a carta do hero ao centro do leque. */
  const alvo = () => {
    const de = viajante.getBoundingClientRect()
    const para = destino.getBoundingClientRect()
    return {
      x:
        Number(gsap.getProperty(viajante, 'x')) +
        para.left +
        para.width / 2 -
        de.left -
        de.width / 2,
      y:
        Number(gsap.getProperty(viajante, 'y')) +
        para.top +
        para.height / 2 -
        de.top -
        de.height / 2,
      scale: destino.offsetWidth / viajante.offsetWidth,
    }
  }
  const pousar = (chegou: boolean) => {
    destino.toggleAttribute('data-aguardando', !chegou)
    viajante.style.visibility = chegou ? 'hidden' : ''
  }
  const linha = gsap
    .timeline({
      defaults: { duration: 1, ease: 'power1.inOut' },
      scrollTrigger: {
        trigger: '#inicio',
        start: 0,
        endTrigger: destino,
        end: 'center 45%',
        scrub: SUAVIZACAO,
        invalidateOnRefresh: true,
      },
      // A troca segue a posição da carta, não a da rolagem, que chega antes.
      onUpdate: () => pousar(linha.progress() === 1),
    })
    .to(
      viajante,
      { x: () => alvo().x, y: () => alvo().y, scale: () => alvo().scale, rotation: 0 },
      0,
    )
    .to(giro, { rotationY: 360 }, 0)
    .from(
      outras,
      { rotation: 0, duration: 1 - INICIO_LEQUE, ease: 'power2.out', stagger: 0.03 },
      INICIO_LEQUE,
    )
  pousar(false)

  if (matchMedia('(pointer: fine)').matches) {
    gsap.set(carta, { transformPerspective: 1200 })
    const opcoes = { duration: 0.8, ease: 'power3.out' }
    const emX = gsap.quickTo(carta, 'rotationX', opcoes)
    const emY = gsap.quickTo(carta, 'rotationY', opcoes)
    window.addEventListener(
      'pointermove',
      (evento) => {
        emY((evento.clientX / innerWidth - 0.5) * 2 * INCLINACAO_PONTEIRO)
        emX((0.5 - evento.clientY / innerHeight) * 2 * INCLINACAO_PONTEIRO)
      },
      { signal },
    )
  }

  signal.addEventListener('abort', () => {
    linha.scrollTrigger?.kill()
    linha.kill()
    gsap.killTweensOf(carta)
    gsap.set([viajante, carta, giro, ...outras], { clearProps: 'all' })
    pousar(true)
    viajante.style.visibility = ''
  })
}
