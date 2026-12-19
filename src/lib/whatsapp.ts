import type { Tiragem } from '../content/tiragens'
import { site } from '../content/site'
export function whatsapp(mensagem = site.mensagens.contato) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

export function agendamento(tiragem: Tiragem, instante: number) {
  const timeZone = site.agenda.fuso
  const data = new Date(instante)
  const dia = data.toLocaleDateString('pt-BR', {
    timeZone,
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
  })
  const hora = data
    .toLocaleTimeString('pt-BR', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .replace(':', 'h')
  return whatsapp(site.mensagens.agendamento(tiragem.nome, tiragem.duracaoMinutos, dia, hora))
}
