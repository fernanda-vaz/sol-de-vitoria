import { agenda } from '../../content/agenda'
import { SEGUNDO } from '../tempo'
import type { Intervalo } from './calculo'

export const ENDERECO_DISPONIBILIDADE = '/api/disponibilidade'
/** Valores do cabeçalho X-Agenda quando a resposta não vem do Google. */
export type ModoAgenda = 'simulada' | 'teste-local'

type Opcoes = { revalidar?: boolean; limiteSegundos?: number; cache?: RequestCache }

/** Consulta os intervalos livres dos próximos dias. Lança um erro se a rota falhar. */
export async function buscarLivres({
  revalidar = false,
  limiteSegundos = 15,
  cache = 'default',
}: Opcoes = {}) {
  const parametros = new URLSearchParams({ dias: String(agenda.dias) })
  if (revalidar) parametros.set('revalidar', '1')
  const resposta = await fetch(`${ENDERECO_DISPONIBILIDADE}?${parametros}`, {
    cache,
    signal: AbortSignal.timeout(limiteSegundos * SEGUNDO),
  })
  if (!resposta.ok) throw new Error(`Agenda respondeu ${resposta.status}`)
  return {
    livres: (await resposta.json()) as Intervalo[],
    modo: resposta.headers.get('X-Agenda') as ModoAgenda | null,
  }
}
