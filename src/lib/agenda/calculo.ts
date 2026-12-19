import { fromZonedTime } from 'date-fns-tz'
import { agenda, type RegrasAgenda } from '../../content/agenda'
import { minutos } from '../tempo'

// Instantes em milissegundos, com o fim exclusivo.
export type Intervalo = { inicio: number; fim: number }

const { fuso } = agenda

// Reutilizar o formatador evita carregar o formatador genérico de datas na bio.
const calendario = new Intl.DateTimeFormat('en-CA', {
  timeZone: fuso,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** Data AAAA-MM-DD do instante no fuso da agenda. */
export function diaLocal(instante: number) {
  const partes = Object.fromEntries(
    calendario.formatToParts(instante).map((parte) => [parte.type, parte.value]),
  )
  return `${partes.year}-${partes.month}-${partes.day}`
}

/** Instante do horário `hora` no dia `dia`, no fuso da agenda. */
export const instanteLocal = (dia: string, hora = '00:00') =>
  fromZonedTime(`${dia}T${hora}`, fuso).getTime()

/** Meio-dia UTC do dia: cai na mesma data em qualquer fuso do Brasil. */
export const meioDia = (dia: string) => new Date(`${dia}T12:00:00Z`)

export function deslocarDia(dia: string, quantidade: number) {
  const data = new Date(`${dia}T00:00:00Z`)
  data.setUTCDate(data.getUTCDate() + quantidade)
  return data.toISOString().slice(0, 10)
}

export const proximosDias = (primeiro: string, quantidade: number) =>
  Array.from({ length: quantidade }, (_, i) => deslocarDia(primeiro, i))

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

/** Divide o intervalo à meia-noite local para que cada parte pertença a um único dia. */
function dividirPorDia(inicio: number, fim: number) {
  const partes: Intervalo[] = []
  while (inicio < fim) {
    const limite = Math.min(fim, instanteLocal(deslocarDia(diaLocal(inicio), 1)))
    partes.push({ inicio, fim: limite })
    inicio = limite
  }
  return partes
}

export function calcularLivres(
  janelas: Intervalo[],
  ocupados: Intervalo[],
  { intervaloMinutos }: Pick<RegrasAgenda, 'intervaloMinutos'> = agenda,
) {
  const livres: Intervalo[] = []
  const pausa = minutos(intervaloMinutos)
  // A pausa vale dos dois lados de um compromisso, sem encurtar o expediente.
  const bloqueios = unir(ocupados).map(({ inicio, fim }) => ({
    inicio: inicio - pausa,
    fim: fim + pausa,
  }))
  for (const janela of unir(janelas)) {
    let cursor = janela.inicio
    for (const bloqueio of bloqueios) {
      if (bloqueio.fim <= cursor) continue
      if (bloqueio.inicio >= janela.fim) break
      livres.push(...dividirPorDia(cursor, bloqueio.inicio))
      cursor = bloqueio.fim
    }
    livres.push(...dividirPorDia(cursor, janela.fim))
  }
  return livres
}

export function gerarHorarios(
  livres: Intervalo[],
  duracaoMinutos: number,
  agora: number,
  { antecedenciaMinutos, passoMinutos }: Omit<RegrasAgenda, 'intervaloMinutos'> = agenda,
) {
  if (!Number.isInteger(duracaoMinutos) || duracaoMinutos <= 0) throw new Error('Duração inválida')
  const minimo = agora + minutos(antecedenciaMinutos)
  const passo = minutos(passoMinutos)
  const duracao = minutos(duracaoMinutos)
  const horarios: number[] = []
  for (const { inicio, fim } of livres) {
    const base = instanteLocal(diaLocal(inicio))
    const primeiro = base + Math.ceil((Math.max(inicio, minimo) - base) / passo) * passo
    for (let t = primeiro; t + duracao <= fim; t += passo) horarios.push(t)
  }
  return horarios
}

/** Agrupa instantes pela data local, mantendo a ordem de entrada. */
export function agruparPorDia(instantes: number[]) {
  const porDia = new Map<string, number[]>()
  for (const instante of instantes) {
    const dia = diaLocal(instante)
    const lista = porDia.get(dia)
    if (lista) lista.push(instante)
    else porDia.set(dia, [instante])
  }
  return porDia
}
