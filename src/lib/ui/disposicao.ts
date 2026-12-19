import { movimento } from '../../content/movimento'
import { ui } from '../../content/ui'

/** Eventos disparados no botão em volta da troca, usados pela animação em lib/motion/tiragens.ts. */
export const ANTES_DISPOR = 'antes-dispor'
export const DISPOR = 'dispor'

/** Alterna cada botão .disposicao entre o monte fechado e o desenho aberto da tiragem. */
export function iniciarDisposicoes() {
  for (const botao of document.querySelectorAll<HTMLButtonElement>('.disposicao')) {
    const descricao = botao.dataset.descricao ?? ''
    const legenda = botao.querySelector('[data-legenda]')!
    const mostrar = (aberta: boolean) => {
      const acao = aberta ? movimento.fechar : movimento.abrir
      botao.setAttribute('aria-expanded', String(aberta))
      botao.setAttribute('aria-label', acao + ui.separador + descricao)
      legenda.textContent = acao
    }
    mostrar(false)
    botao.addEventListener('click', () => {
      botao.dispatchEvent(new Event(ANTES_DISPOR))
      mostrar(botao.getAttribute('aria-expanded') !== 'true')
      botao.dispatchEvent(new Event(DISPOR))
    })
  }
}
