// Cartas de um baralho Lenormand alemão de c. 1875–1899, em domínio público
// (Bibliothèque nationale de France, Gallica, btv1b105433047). Imagens em src/assets/cartas/.
export const cartas = {
  sol: { nome: 'O Sol', texto: 'O que já está claro e só pede a sua confiança?' },
  lua: { nome: 'A Lua', texto: 'Que sentimento merece sua atenção hoje?' },
  estrela: { nome: 'A Estrela', texto: 'Qual desejo pode orientar seu próximo passo?' },
  chave: { nome: 'A Chave', texto: 'O que já está ao seu alcance para mudar?' },
  trevo: { nome: 'O Trevo', texto: 'Que pequena oportunidade você pode acolher?' },
} as const
export type NomeCarta = keyof typeof cartas
export const nomesCartas = Object.keys(cartas) as NomeCarta[]

/** Cartas do leque com o ângulo de cada uma; a central (ângulo 0) vem por último para ficar à frente. */
export const leque: { carta: NomeCarta; angulo: number }[] = [
  { carta: 'lua', angulo: -26 },
  { carta: 'estrela', angulo: 26 },
  { carta: 'chave', angulo: -13 },
  { carta: 'trevo', angulo: 13 },
  { carta: 'sol', angulo: 0 },
]
/** Carta que ilustra cada tiragem, na ordem de src/content/tiragens.ts. */
export const cartasTiragens: NomeCarta[] = ['lua', 'estrela', 'chave', 'trevo']
export const descricaoCarta = (carta: NomeCarta) =>
  `Carta ${cartas[carta].nome} de um baralho cigano do século XIX`
