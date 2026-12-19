import { agenda } from '../content/agenda'
import { meioDia } from './agenda/calculo'

const timeZone = agenda.fuso
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const relogio = new Intl.DateTimeFormat('pt-BR', {
  timeZone,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const porExtenso = new Intl.DateTimeFormat('pt-BR', {
  timeZone,
  weekday: 'long',
  day: '2-digit',
  month: '2-digit',
})
const semanaCurta = new Intl.DateTimeFormat('pt-BR', { timeZone, weekday: 'short' })
const diaMes = new Intl.DateTimeFormat('pt-BR', { timeZone, day: '2-digit', month: '2-digit' })
const completo = new Intl.DateTimeFormat('pt-BR', { timeZone, dateStyle: 'full' })

/** R$ 45,00 */
export const preco = (centavos: number) => moeda.format(centavos / 100)

/** 15:30 */
export const horaRelogio = (instante: number) => relogio.format(instante)

/** 15h30 */
export const horaCurta = (instante: number) => horaRelogio(instante).replace(':', 'h')

/** quinta-feira, 14/01 */
export const diaPorExtenso = (instante: number) => porExtenso.format(instante)

/** Rótulos de um dia AAAA-MM-DD para o seletor de datas. */
export function rotuloDia(dia: string) {
  const data = meioDia(dia)
  return {
    semana: semanaCurta.format(data),
    data: diaMes.format(data),
    completo: completo.format(data),
  }
}
