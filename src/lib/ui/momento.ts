import { movimento } from '../../content/movimento'
import { ui } from '../../content/ui'
import { elemento } from '../dom'

/** A3: tocar em uma carta do leque sorteia a carta do momento. */
export function sortear() {
  const texto = elemento('[data-momento]')
  texto.textContent = movimento.convite
  const cartas = document.querySelectorAll<HTMLButtonElement>('[data-angulo]')
  for (const carta of cartas) {
    carta.disabled = false
    carta.onclick = () => {
      if (carta.classList.contains('escolhida')) {
        carta.classList.remove('escolhida')
        carta.setAttribute('aria-pressed', 'false')
        texto.textContent = movimento.convite
        return
      }
      const sorteio = movimento.cartas[Math.floor(Math.random() * movimento.cartas.length)]
      for (const outra of cartas) {
        outra.classList.toggle('escolhida', outra === carta)
        outra.setAttribute('aria-pressed', String(outra === carta))
      }
      for (const icone of carta.querySelectorAll<HTMLElement>('[data-icone]'))
        icone.hidden = icone.dataset.icone !== sorteio.icone
      texto.textContent = sorteio.nome + ui.separador + sorteio.texto
    }
  }
}
