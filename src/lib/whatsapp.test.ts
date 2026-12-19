import { describe, expect, it } from 'vitest'
import { instanteLocal } from './agenda/calculo'
import { diaPorExtenso, horaCurta, horaRelogio, preco, rotuloDia } from './formatar'
import { agendamento, whatsapp } from './whatsapp'
import { atributosLink } from './links'

const instante = instanteLocal('2027-01-14', '15:30')
const texto = (url: string) => new URL(url).searchParams.get('text')

describe('formatação', () => {
  it('usa o horário de Brasília e o formato do site', () => {
    expect(horaRelogio(instante)).toBe('15:30')
    expect(horaCurta(instante)).toBe('15h30')
    expect(diaPorExtenso(instante)).toBe('quinta-feira, 14/01')
    expect(preco(4500)).toBe('R$\u00a045,00')
    expect(rotuloDia('2027-01-14')).toEqual({
      semana: 'qui.',
      data: '14/01',
      completo: 'quinta-feira, 14 de janeiro de 2027',
    })
  })
})

describe('whatsapp', () => {
  it('usa a mensagem geral por padrão', () => {
    const url = new URL(whatsapp())
    expect(url.origin + url.pathname).toBe('https://wa.me/5561981574604')
    expect(texto(url.href)).toBe('Olá, Rayssa! Vim pelo seu site.')
  })
  it('monta a mensagem completa de agendamento', () => {
    const tiragem = {
      id: 'x',
      nome: 'Encruzilhada',
      duracaoMinutos: 30,
      precoCentavos: 0,
      indicacao: '',
      quantidadeCartas: 5,
    } as const
    expect(texto(agendamento(tiragem, instante))).toBe(
      'Olá, Rayssa! Vi seu site e gostaria de agendar:\nTiragem: Encruzilhada (30 min)\nDia: quinta-feira, 14/01\nHorário: 15h30\nMeu nome é ',
    )
  })
})

describe('atributosLink', () => {
  it('abre só links externos em nova aba', () => {
    expect(atributosLink('https://wa.me/1')).toEqual({ target: '_blank', rel: 'noopener' })
    expect(atributosLink('/#agenda')).toEqual({})
    expect(atributosLink(undefined)).toEqual({})
  })
})
