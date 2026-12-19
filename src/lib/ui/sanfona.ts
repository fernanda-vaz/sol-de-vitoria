import { elemento } from '../dom'

/**
 * Anima a altura de cada <details data-sanfona> ao abrir e fechar. O atributo `data-aberta`
 * guarda o destino do movimento, porque `open` só sai quando o fechamento termina.
 */
export function iniciarSanfonas() {
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)')
  const estilos = getComputedStyle(document.documentElement)
  const duration = parseFloat(estilos.getPropertyValue('--dur-media'))
  const easing = estilos.getPropertyValue('--ease-suave').trim()
  for (const sanfona of document.querySelectorAll<HTMLDetailsElement>('details[data-sanfona]')) {
    const corpo = elemento('[data-corpo]', sanfona)
    let animacao: Animation | undefined
    let aberta = sanfona.open
    sanfona.dataset.aberta = String(aberta)
    elemento('summary', sanfona).addEventListener('click', (evento) => {
      evento.preventDefault()
      aberta = !aberta
      sanfona.dataset.aberta = String(aberta)
      // Mede antes de cancelar para retomar do ponto em que um movimento anterior parou.
      const de = sanfona.open ? corpo.offsetHeight : 0
      animacao?.cancel()
      if (reduzido.matches) {
        sanfona.open = aberta
        return
      }
      sanfona.open = true
      const ate = aberta ? corpo.scrollHeight : 0
      const atual = corpo.animate(
        { height: [`${de}px`, `${ate}px`], opacity: [de ? 1 : 0, aberta ? 1 : 0] },
        { duration, easing, fill: 'forwards' },
      )
      animacao = atual
      atual.onfinish = () => {
        sanfona.open = aberta
        atual.cancel()
      }
    })
  }
}
