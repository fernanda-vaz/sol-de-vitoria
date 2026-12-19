import { bio } from '../../content/links'
import { site } from '../../content/site'
import { tiragens } from '../../content/tiragens'
import { gerarHorarios } from './calculo'

export async function proximoHorario() {
  try {
    const resposta = await fetch('/api/disponibilidade?dias=' + site.agenda.dias, {
      signal: AbortSignal.timeout(10000),
    })
    if (!resposta.ok || resposta.headers.get('X-Agenda') === 'simulada' || !tiragens.length)
      return ''
    const curta = tiragens.reduce((a, b) => (a.duracaoMinutos <= b.duracaoMinutos ? a : b))
    const [primeiro] = gerarHorarios(await resposta.json(), curta.duracaoMinutos, Date.now())
    if (primeiro === undefined) return ''
    const timeZone = site.agenda.fuso
    const data = new Date(primeiro)
    const dia = data.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      timeZone,
    })
    const hora = data
      .toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
        timeZone,
      })
      .replace(':', 'h')
    return bio.proximo(dia, hora, curta.nome)
  } catch {
    return ''
  }
}
