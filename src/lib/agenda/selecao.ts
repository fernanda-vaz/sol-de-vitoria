import { agruparPorDia, diaLocal } from './calculo'

export type Selecao = { dia: string; escolhido?: number }

/**
 * Ajusta a seleção às vagas atuais: descarta o horário que sumiu e, se o dia
 * escolhido ficou sem vagas, passa para o primeiro dia com vaga (ou hoje).
 */
export function ajustarSelecao(vagas: number[], atual: Selecao, agora: number) {
  const porDia = agruparPorDia(vagas)
  const perdeu = atual.escolhido !== undefined && !vagas.includes(atual.escolhido)
  const escolhido = perdeu ? undefined : atual.escolhido
  const dia = porDia.has(atual.dia) ? atual.dia : diaLocal(vagas[0] ?? agora)
  return { porDia, perdeu, selecao: { dia, escolhido } satisfies Selecao }
}
