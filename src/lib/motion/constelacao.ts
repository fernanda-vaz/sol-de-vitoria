import { gsap } from 'gsap'
import { elemento } from '../dom'
export function constelacao() {
  const linha = elemento<SVGPathElement>('[data-constelacao] path')
  const tamanho = linha.getTotalLength()
  gsap.fromTo(
    linha,
    { strokeDasharray: tamanho, strokeDashoffset: tamanho },
    {
      strokeDashoffset: 0,
      scrollTrigger: { trigger: linha, start: 'top 95%', end: 'top 55%', scrub: true },
    },
  )
}
