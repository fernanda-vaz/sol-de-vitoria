import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { titulos } from './titulos'
import { viagem } from './viagem'
import { revelar } from './revelar'
import { passos } from './passos'
import { leitura } from './leitura'
import { tiragens } from './tiragens'
import { horarios } from './horarios'
import { retrato } from './retrato'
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
    // A viagem da carta só começa com a carta em repouso, depois da abertura.
    const iniciarViagem = () => void executar('viagem', () => viagem(signal))
    let limparAbertura: Limpeza = undefined
    try {
      limparAbertura = abertura(iniciarViagem)
    } catch (erro) {
      console.warn('Animação "abertura" desativada', erro)
      document.documentElement.classList.remove('abrindo')
      iniciarViagem()
    }
    const limpezas = [
      limparAbertura,
      executar('titulos', titulos),
      executar('revelar', revelar),
      executar('passos', passos),
      executar('leitura', leitura),
      executar('tiragens', () => tiragens(signal)),
      executar('horarios', () => horarios(signal)),
      executar('retrato', retrato),
      executar('brilho', () => brilho(signal)),
    ]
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
