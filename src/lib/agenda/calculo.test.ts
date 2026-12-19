import { describe, it, expect } from 'vitest'
import { calcularLivres, gerarHorarios, instanteLocal } from './calculo'
const t = (hora: string, dia = '2027-01-12') => instanteLocal(dia, hora)
const faixa = (a: string, b: string) => ({ inicio: t(a), fim: t(b) })
const janela = faixa('14:00', '18:00')
describe('Disponibilidade no horário de Brasília', () => {
  it('preserva uma janela livre e permite terminar no fechamento', () => {
    const livres = calcularLivres([janela], [])
    expect(livres).toEqual([janela])
    expect(gerarHorarios(livres, 90, t('10:00')).at(-1)).toBe(t('16:30'))
  })
  it('remove um compromisso com quinze minutos de pausa antes e depois', () => {
    const livres = calcularLivres([janela], [faixa('15:00', '16:00')])
    expect(livres).toEqual([faixa('14:00', '14:45'), faixa('16:15', '18:00')])
    expect(gerarHorarios(livres, 45, t('11:00'))).toEqual([t('14:00'), t('16:30'), t('17:00')])
  })
  it('descarta uma janela inteiramente ocupada', () => {
    expect(calcularLivres([janela], [faixa('13:00', '19:00')])).toEqual([])
  })
  it('trata um dia inteiro com fim exclusivo', () => {
    expect(
      calcularLivres([janela], [{ inicio: t('00:00'), fim: t('00:00', '2027-01-13') }]),
    ).toEqual([])
  })
  it('separa as datas à meia-noite de São Paulo, inclusive na virada do ano', () => {
    const inicio = t('23:00', '2026-12-31'),
      meia = t('00:00', '2027-01-01'),
      fim = t('01:00', '2027-01-01')
    expect(new Date(meia).toISOString()).toBe('2027-01-01T03:00:00.000Z')
    expect(calcularLivres([{ inicio, fim }], [])).toEqual([
      { inicio, fim: meia },
      { inicio: meia, fim },
    ])
  })
  it('respeita duas horas exatas e arredonda para o próximo passo', () => {
    expect(gerarHorarios([janela], 30, t('12:00'))[0]).toBe(t('14:00'))
    expect(gerarHorarios([janela], 30, t('12:01'))[0]).toBe(t('14:30'))
  })
  it('une sobreposições sem duplicatas nem mutação', () => {
    const janelas = [faixa('15:00', '17:00'), janela]
    expect(calcularLivres(janelas, [faixa('15:00', '16:00'), faixa('15:30', '17:00')])).toEqual([
      faixa('14:00', '14:45'),
      faixa('17:15', '18:00'),
    ])
    expect(janelas[0].inicio).toBe(t('15:00'))
  })
  it('aceita regras diferentes das do site', () => {
    expect(calcularLivres([janela], [faixa('15:00', '16:00')], { intervaloMinutos: 0 })).toEqual([
      faixa('14:00', '15:00'),
      faixa('16:00', '18:00'),
    ])
    const regras = { antecedenciaMinutos: 0, passoMinutos: 60 }
    expect(gerarHorarios([janela], 60, t('14:00'), regras)).toEqual([
      t('14:00'),
      t('15:00'),
      t('16:00'),
      t('17:00'),
    ])
  })
})
