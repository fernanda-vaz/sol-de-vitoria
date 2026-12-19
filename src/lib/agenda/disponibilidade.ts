import { z } from 'zod'
import { site } from '../../content/site'
import { calcularLivres, diaLocal, deslocarDia, instanteLocal, type Intervalo } from './calculo'
import { consultarGoogle } from './google'

const resposta = z.array(
  z.strictObject({ inicio: z.int(), fim: z.int() }).refine((i) => i.inicio < i.fim),
)
function simular(primeiro: string, dias: number) {
  const expediente = site.agenda.expedienteExemplo
  const janelas: Intervalo[] = []
  for (let i = 0; i < dias; i++) {
    const dia = deslocarDia(primeiro, i)
    if (expediente.diasDaSemana.includes(new Date(dia + 'T12:00:00Z').getUTCDay())) {
      janelas.push({
        inicio: instanteLocal(dia, expediente.inicio),
        fim: instanteLocal(dia, expediente.fim),
      })
    }
  }
  return { janelas, ocupados: [] }
}
export async function disponibilidade(
  url: URL,
  env: Record<string, string | undefined>,
  agora: number,
) {
  const dias = url.searchParams.get('dias') ?? String(site.agenda.dias)
  if (
    !/^[1-9]\d?$/.test(dias) ||
    Number(dias) > site.agenda.dias ||
    url.searchParams.getAll('dias').length > 1
  )
    return new Response(null, { status: 400, headers: { 'Cache-Control': 'no-store' } })
  try {
    const primeiro = diaLocal(agora)
    const periodo = {
      inicio: instanteLocal(primeiro),
      fim: instanteLocal(deslocarDia(primeiro, Number(dias))),
    }
    const mock = env.AGENDA_MOCK === '1' && env.VERCEL_ENV !== 'production'
    const { janelas, ocupados } = mock
      ? simular(primeiro, Number(dias))
      : await consultarGoogle(periodo, env)
    const livres = resposta.parse(calcularLivres(janelas, ocupados))
    return Response.json(livres, {
      headers: mock
        ? { 'Cache-Control': 'no-store', 'X-Agenda': 'simulada' }
        : url.searchParams.get('revalidar') === '1'
          ? { 'Cache-Control': 'no-store' }
          : {
              'Cache-Control': 's-maxage=60, stale-while-revalidate=300',
              // Na Vercel, aguardar nova consulta ao expirar o minuto.
              'Vercel-CDN-Cache-Control': 's-maxage=60, must-revalidate',
            },
    })
  } catch {
    return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
