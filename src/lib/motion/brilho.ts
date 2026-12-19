import { elemento } from '../dom'
import { seletoresAgenda } from '../agenda/seletores'

/** A11: o brilho percorre a borda do botão do WhatsApp quando um horário é escolhido. */
export function brilho(signal: AbortSignal) {
  const botao = elemento(seletoresAgenda.enviar)
  elemento(seletoresAgenda.horas).addEventListener(
    'change',
    () => {
      botao.classList.remove('brilho')
      // Dois quadros garantem que a remoção seja aplicada antes de reiniciar a animação.
      requestAnimationFrame(() => requestAnimationFrame(() => botao.classList.add('brilho')))
    },
    { signal },
  )
}
