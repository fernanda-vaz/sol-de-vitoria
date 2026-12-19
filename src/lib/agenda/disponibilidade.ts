import { z } from 'zod'
import { agenda } from '../../content/agenda'
import { DIA } from '../tempo'
import type { ModoAgenda } from './api'
import {
  calcularLivres,
  diaLocal,
  deslocarDia,
  instanteLocal,
  meioDia,
  proximosDias,
  type Intervalo,
} from './calculo'
import { consultarGoogle } from './google'

type Env = Record<string, string | undefined>
type Dados = { janelas: Intervalo[]; ocupados: Intervalo[] }
type Pedido = { primeiro: string; dias: number; agora: number; revalidar: boolean }
type Fonte = {
  modo?: ModoAgenda
  carregar: (pedido: Pedido) => Promise<Dados> | Dados
  cabecalhos: (pedido: Pedido) => Record<string, string>
}

const SEM_CACHE = { 'Cache-Control': 'no-store' }
const intervalos = z.array(
  z.strictObject({ inicio: z.int(), fim: z.int() }).refine((i) => i.inicio < i.fim),
)

/** Janelas fictícias do expediente de exemplo, usadas na simulação e no teste local. */
function expedienteExemplo(primeiro: string, dias: number) {
  const { diasDaSemana, inicio, fim } = agenda.expedienteExemplo
  return proximosDias(primeiro, dias)
    .filter((dia) => diasDaSemana.includes(meioDia(dia).getUTCDay()))
    .map((dia) => ({ inicio: instanteLocal(dia, inicio), fim: instanteLocal(dia, fim) }))
}

/** Cópia local dos ocupados do Google, válida por 24 horas a partir da captura. */
function agendaLocal(json: string, { primeiro, dias, agora }: Pedido): Dados {
  const dados = z.strictObject({ captura: z.int(), ocupados: intervalos }).parse(JSON.parse(json))
  if (dados.captura > agora || agora - dados.captura >= DIA)
    throw new Error('Atualize a disponibilidade local')
  const fim = instanteLocal(deslocarDia(diaLocal(dados.captura), agenda.dias))
  return {
    janelas: expedienteExemplo(primeiro, dias).filter((janela) => janela.fim <= fim),
    ocupados: dados.ocupados,
  }
}

function escolherFonte(env: Env): Fonte {
  const simulada = env.AGENDA_MOCK === '1' && env.VERCEL_ENV !== 'production'
  const local = env.VERCEL_ENV === undefined && !simulada ? env.AGENDA_TESTE_LOCAL : undefined
  if (local)
    return {
      modo: 'teste-local',
      carregar: (pedido) => agendaLocal(local, pedido),
      cabecalhos: () => ({ 'Cache-Control': 'private, no-store' }),
    }
  if (simulada)
    return {
      modo: 'simulada',
      carregar: ({ primeiro, dias }) => ({
        janelas: expedienteExemplo(primeiro, dias),
        ocupados: [],
      }),
      cabecalhos: () => SEM_CACHE,
    }
  return {
    carregar: ({ primeiro, dias }) =>
      consultarGoogle(
        { inicio: instanteLocal(primeiro), fim: instanteLocal(deslocarDia(primeiro, dias)) },
        env,
      ),
    cabecalhos: ({ revalidar }) =>
      revalidar
        ? SEM_CACHE
        : {
            'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
            // Na Vercel, aguardar nova consulta ao expirar o minuto.
            'Vercel-CDN-Cache-Control': 's-maxage=60, must-revalidate',
          },
  }
}

/** Lê `dias` (1 a agenda.dias, uma única vez); devolve undefined se for inválido. */
function lerDias(url: URL) {
  const valores = url.searchParams.getAll('dias')
  if (valores.length > 1) return
  const dias = valores[0] ?? String(agenda.dias)
  if (!/^[1-9]\d?$/.test(dias) || Number(dias) > agenda.dias) return
  return Number(dias)
}

export async function disponibilidade(url: URL, env: Env, agora: number) {
  const dias = lerDias(url)
  if (dias === undefined) return new Response(null, { status: 400, headers: SEM_CACHE })
  const pedido: Pedido = {
    primeiro: diaLocal(agora),
    dias,
    agora,
    revalidar: url.searchParams.get('revalidar') === '1',
  }
  try {
    const fonte = escolherFonte(env)
    const { janelas, ocupados } = await fonte.carregar(pedido)
    const livres = intervalos.parse(calcularLivres(janelas, ocupados))
    return Response.json(livres, {
      headers: { ...fonte.cabecalhos(pedido), ...(fonte.modo && { 'X-Agenda': fonte.modo }) },
    })
  } catch {
    return new Response(null, { status: 503, headers: SEM_CACHE })
  }
}
