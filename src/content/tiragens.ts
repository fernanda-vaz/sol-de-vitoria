import type { movimento } from './movimento'

export type Tiragem = {
  id: string
  nome: string
  duracaoMinutos: number
  precoCentavos: number
  indicacao: string
  // Cada quantidade precisa de um desenho em movimento.desenhos.
  quantidadeCartas: keyof typeof movimento.desenhos
}

// TODO Confirmar todo o catálogo com a Rayssa antes da publicação.
export const tiragens: Tiragem[] = [
  {
    id: 'pergunta',
    nome: 'Uma pergunta',
    quantidadeCartas: 3,
    duracaoMinutos: 20,
    precoCentavos: 4500,
    indicacao:
      'Para quem tem uma dúvida pontual. Três cartas em linha mostram o contexto, o desafio e um possível próximo passo.',
  },
  {
    id: 'encruzilhada',
    nome: 'Encruzilhada',
    quantidadeCartas: 5,
    duracaoMinutos: 30,
    precoCentavos: 7500,
    indicacao:
      'Para quem está entre duas escolhas e quer comparar o que favorece ou dificulta cada caminho.',
  },
  {
    id: 'panorama',
    nome: 'Panorama do mês',
    quantidadeCartas: 9,
    duracaoMinutos: 45,
    precoCentavos: 11000,
    indicacao:
      'Para organizar prioridades do mês e perceber como trabalho, relações e vida pessoal se conectam.',
  },
  {
    id: 'mesa-real',
    nome: 'Mesa Real',
    quantidadeCartas: 36,
    duracaoMinutos: 90,
    precoCentavos: 22000,
    indicacao:
      'Para momentos de transição em que várias áreas da vida pedem atenção. A mesa reúne o baralho inteiro.',
  },
]
