import { movimento } from '../../content/movimento'
import { elemento } from '../dom'

/** A3: tocar em uma carta do leque destaca a carta e mostra a mensagem dela. */
export function iniciarLeque() {
  const texto = elemento('[data-momento]')
  texto.textContent = movimento.convite
  const botoes = elemento('[data-leque]').querySelectorAll('button')
  for (const botao of botoes) {
    botao.disabled = false
    botao.addEventListener('click', () => {
      const escolher = !botao.classList.contains('escolhida')
      for (const outro of botoes) {
        const ativo = escolher && outro === botao
        outro.classList.toggle('escolhida', ativo)
        outro.setAttribute('aria-pressed', String(ativo))
      }
      texto.textContent = escolher ? botao.dataset.mensagem! : movimento.convite
    })
  }
}
