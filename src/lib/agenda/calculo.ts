import { addMinutes } from 'date-fns'
import { fromZonedTime } from 'date-fns-tz'
import { site } from '../../content/site'

const { fuso, intervaloMinutos, passoMinutos, antecedenciaMinutos } = site.agenda
// Instantes em milissegundos, com o fim exclusivo.
export type Intervalo = { inicio: number; fim: number }
// Reutilizar o formatador evita carregar o formatador genérico de datas na bio.
const calendario = new Intl.DateTimeFormat('en-CA', {
  timeZone: fuso,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
export function diaLocal(instante: number) {
  const partes = Object.fromEntries(
    calendario.formatToParts(instante).map((p) => [p.type, p.value]),
  )
  return `${partes.year}-${partes.month}-${partes.day}`
}
export const instanteLocal = (dia: string, hora = '00:00') =>
  fromZonedTime(dia + 'T' + hora, fuso).getTime()

export function deslocarDia(dia: string, quantidade: number) {
  const data = new Date(dia + 'T00:00:00Z')
  data.setUTCDate(data.getUTCDate() + quantidade)
  return data.toISOString().slice(0, 10)
}

function unir(intervalos: Intervalo[]) {
  const resultado: Intervalo[] = []
  for (const { inicio, fim } of [...intervalos].sort((a, b) => a.inicio - b.inicio)) {
    if (!Number.isFinite(inicio) || !Number.isFinite(fim) || inicio >= fim)
      throw new Error('Intervalo inválido')
    const ultimo = resultado.at(-1)
    if (ultimo && inicio <= ultimo.fim) ultimo.fim = Math.max(ultimo.fim, fim)
    else resultado.push({ inicio, fim })
  }
  return resultado
}

export function calcularLivres(janelas: Intervalo[], ocupados: Intervalo[]) {
  const livres: Intervalo[] = []
  // A pausa vale dos dois lados de um compromisso, sem encurtar o expediente.
  const bloqueios = unir(ocupados).map(({ inicio, fim }) => ({
    inicio: addMinutes(inicio, -intervaloMinutos).getTime(),
    fim: addMinutes(fim, intervaloMinutos).getTime(),
  }))
  function adicionar(inicio: number, fim: number) {
    while (inicio < fim) {
      const limite = Math.min(fim, instanteLocal(deslocarDia(diaLocal(inicio), 1)))
      livres.push({ inicio, fim: limite })
      inicio = limite
    }
  }
  for (const janela of unir(janelas)) {
    let cursor = janela.inicio
    for (const bloqueio of bloqueios) {
      if (bloqueio.fim <= cursor) continue
      if (bloqueio.inicio >= janela.fim) break
      adicionar(cursor, bloqueio.inicio)
      cursor = bloqueio.fim
    }
    adicionar(cursor, janela.fim)
  }
  return livres
}

export function gerarHorarios(livres: Intervalo[], duracao: number, agora: number) {
  if (!Number.isInteger(duracao) || duracao <= 0) throw new Error('Duração inválida')
  const minimo = addMinutes(agora, antecedenciaMinutos).getTime()
  const horarios: number[] = []
  const passo = passoMinutos * 60000
  for (const { inicio, fim } of livres) {
    const base = instanteLocal(diaLocal(inicio))
    const primeiro = base + Math.ceil((Math.max(inicio, minimo) - base) / passo) * passo
    for (let t = primeiro; t + duracao * 60000 <= fim; t += passo) horarios.push(t)
  }
  return horarios
}
