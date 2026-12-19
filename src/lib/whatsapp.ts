import type { Tiragem } from '../content/tiragens'
import { mensagens } from '../content/mensagens'
import { site } from '../content/site'
import { diaPorExtenso, horaCurta } from './formatar'

export function whatsapp(mensagem = mensagens.contato) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

export function agendamento(tiragem: Tiragem, instante: number) {
  return whatsapp(
    mensagens.agendamento(
      tiragem.nome,
      tiragem.duracaoMinutos,
      diaPorExtenso(instante),
      horaCurta(instante),
    ),
  )
}

/** Abre o link em nova aba sem dar acesso à página de origem; cai para a mesma aba se bloqueado. */
export function abrirEmNovaAba(url: string) {
  const aba = window.open('about:blank', '_blank')
  if (!aba) return window.location.assign(url)
  aba.opener = null
  aba.location.replace(url)
}
