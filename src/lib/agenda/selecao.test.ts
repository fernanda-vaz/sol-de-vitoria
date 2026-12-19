import { describe, expect, it } from 'vitest'
import { agruparPorDia, instanteLocal } from './calculo'
import { ajustarSelecao } from './selecao'

const t = (dia: string, hora: string) => instanteLocal(dia, hora)
const agora = t('2027-01-12', '10:00')
const vagas = [t('2027-01-12', '14:00'), t('2027-01-12', '14:30'), t('2027-01-14', '15:30')]

describe('agruparPorDia', () => {
  it('agrupa pela data de Brasília, inclusive perto da meia-noite', () => {
    const tarde = t('2027-01-12', '23:30')
    const porDia = agruparPorDia([...vagas, tarde])
    expect([...porDia.keys()]).toEqual(['2027-01-12', '2027-01-14'])
    expect(porDia.get('2027-01-12')).toEqual([vagas[0], vagas[1], tarde])
  })
})

describe('ajustarSelecao', () => {
  it('mantém dia e horário que continuam livres', () => {
    const r = ajustarSelecao(vagas, { dia: '2027-01-14', escolhido: vagas[2] }, agora)
    expect(r.perdeu).toBe(false)
    expect(r.selecao).toEqual({ dia: '2027-01-14', escolhido: vagas[2] })
  })
  it('descarta o horário que sumiu e avisa', () => {
    const r = ajustarSelecao(vagas.slice(0, 2), { dia: '2027-01-14', escolhido: vagas[2] }, agora)
    expect(r.perdeu).toBe(true)
    expect(r.selecao).toEqual({ dia: '2027-01-12', escolhido: undefined })
  })
  it('sem vagas, volta para hoje', () => {
    const r = ajustarSelecao([], { dia: '2027-01-14' }, agora)
    expect(r.selecao.dia).toBe('2027-01-12')
    expect(r.porDia.size).toBe(0)
  })
})
