import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { titulos } from './titulos'
import { revelar } from './revelar'
import { passos } from './passos'
import { leitura } from './leitura'
import { leque } from './leque'
import { tiragens } from './tiragens'
import { horarios } from './horarios'
import { retrato } from './retrato'
import { constelacao } from './constelacao'
import { abertura } from './abertura'
import { brilho } from './brilho'

type Limpeza = void | (() => void)

/** Isola cada animação: se uma falhar, as demais continuam e o conteúdo segue visível. */
function executar(nome: string, animacao: () => Limpeza): Limpeza {
  try {
    return animacao()
  } catch (erro) {
    console.warn(`Animação "${nome}" desativada`, erro)
  }
}

export function iniciar() {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const controle = new AbortController()
    const { signal } = controle
    const limpezas = [
      executar('titulos', titulos),
      executar('revelar', revelar),
      executar('passos', passos),
      executar('leitura', leitura),
      executar('leque', leque),
      executar('tiragens', () => tiragens(signal)),
      executar('horarios', () => horarios(signal)),
      executar('retrato', retrato),
      executar('constelacao', constelacao),
      executar('abertura', abertura),
      executar('brilho', () => brilho(signal)),
    ]
    if (navigator.hardwareConcurrency > 4)
      void import('./poeira').then((m) => m.poeira(signal)).catch(() => {})
    return () => {
      controle.abort()
      for (const limpar of limpezas) limpar?.()
    }
  })
  media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
    let ativo = true
    let destruir: (() => void) | undefined
    void import('lenis')
      .then(({ default: Lenis }) => {
        if (!ativo) return
        const lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          prevent: (el) => el.tagName === 'DIALOG',
        })
        lenis.on('scroll', ScrollTrigger.update)
        destruir = () => lenis.destroy()
      })
      .catch(() => {})
    return () => {
      ativo = false
      destruir?.()
    }
  })
}
