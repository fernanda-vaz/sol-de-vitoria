import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { elemento } from '../dom'
import { rapida, media, lenta, stagger } from './tempos'

const CHAVE_SESSAO = 'sol-abertura'

/** A abertura só aparece na primeira visita da sessão, chegando de fora e no topo da página. */
function deveAbrir() {
  if (document.referrer && new URL(document.referrer).origin === location.origin) return false
  if (location.hash || scrollY || performance.now() > lenta * 1000) return false
  try {
    if (sessionStorage.getItem(CHAVE_SESSAO)) return false
    sessionStorage.setItem(CHAVE_SESSAO, '1')
    return true
  } catch {
    return false
  }
}

export function abertura() {
  if (!deveAbrir()) return
  const camada = elemento('[data-abertura]')
  const nome = SplitText.create(camada.lastElementChild!, { type: 'chars' })
  const fechar = () => {
    camada.hidden = true
  }
  const limite = setTimeout(fechar, lenta * 1000)
  camada.hidden = false
  gsap
    .timeline({ onComplete: fechar })
    .from(elemento('.carta', camada), { rotationY: 180, duration: media })
    .from(nome.chars, { opacity: 0, yPercent: 25, stagger, duration: rapida }, 0)
    .to(camada, { opacity: 0, duration: rapida }, lenta - rapida)
  return () => {
    clearTimeout(limite)
    fechar()
  }
}
