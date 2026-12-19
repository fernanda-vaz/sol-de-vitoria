import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Flip } from 'gsap/Flip'
import { titulos } from './titulos'
import { leque } from './leque'
import { tiragens } from './tiragens'
import { horarios } from './horarios'
import { retrato } from './retrato'
import { constelacao } from './constelacao'
import { abertura } from './abertura'
import { brilho } from './brilho'
export function iniciar() {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip)
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const controle = new AbortController()
    const { signal } = controle
    titulos()
    leque()
    tiragens(signal)
    horarios(signal)
    retrato()
    constelacao()
    const fechar = abertura()
    brilho(signal)
    if (navigator.hardwareConcurrency > 4)
      void import('./poeira').then((m) => m.poeira(signal)).catch(() => {})
    return () => {
      controle.abort()
      fechar?.()
    }
  })
  media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
    let ativo = true
    let destruir: () => void
    void import('lenis')
      .then(({ default: Lenis }) => {
        if (!ativo) return
        const lenis = new Lenis({
          autoRaf: true,
          prevent: (el) => !!el.closest('dialog,[data-dias],[data-trilho]'),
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
