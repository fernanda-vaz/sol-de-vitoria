import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { curta, media, longa, intervalo } from './tempos'
export function abertura() {
  if (document.referrer && new URL(document.referrer).origin === location.origin) return
  if (location.hash || scrollY || performance.now() > longa * 1000) return
  try {
    if (sessionStorage.getItem('sol-abertura')) return
    sessionStorage.setItem('sol-abertura', '1')
  } catch {
    return
  }
  const camada = document.querySelector<HTMLElement>('[data-abertura]')!
  const nome = SplitText.create(camada.lastElementChild!, { type: 'chars' })
  const fechar = () => {
    camada.hidden = true
  }
  const limite = setTimeout(fechar, longa * 1000)
  camada.hidden = false
  gsap
    .timeline({ onComplete: fechar })
    .from(camada.querySelector('.carta'), { rotationY: 180, duration: media })
    .from(nome.chars, { opacity: 0, yPercent: 25, stagger: intervalo, duration: curta }, 0)
    .to(camada, { opacity: 0, duration: curta }, longa - curta)
  return () => {
    clearTimeout(limite)
    fechar()
  }
}
