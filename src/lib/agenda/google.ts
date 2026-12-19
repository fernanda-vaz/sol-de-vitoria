import { auth, calendar } from 'googleapis/build/src/apis/calendar/index.js'
import { z } from 'zod'
import { agenda } from '../../content/agenda'
import { minutos, SEGUNDO } from '../tempo'
import { instanteLocal, type Intervalo } from './calculo'

const configuracao = z.object({
  GOOGLE_SA_EMAIL: z.email(),
  GOOGLE_SA_PRIVATE_KEY: z
    .string()
    .transform((k) => k.replaceAll('\\n', '\n').trim())
    .pipe(
      z.string().startsWith('-----BEGIN PRIVATE KEY-----').endsWith('-----END PRIVATE KEY-----'),
    ),
  GCAL_JANELAS_ID: z.string().trim().min(1),
  GCAL_OCUPADO_IDS: z
    .string()
    .transform((s) => s.split(',').map((id) => id.trim()))
    .pipe(z.array(z.string().min(1)).min(1).max(50)),
})
const dataGoogle = z.union([
  z.object({ dateTime: z.iso.datetime({ offset: true }) }).transform((d) => Date.parse(d.dateTime)),
  z.object({ date: z.iso.date() }).transform((d) => instanteLocal(d.date)),
])
const evento = z.object({ start: dataGoogle, end: dataGoogle })
const compromisso = z.object({
  start: z.iso.datetime({ offset: true }),
  end: z.iso.datetime({ offset: true }),
})
type Cliente = ReturnType<typeof calendar>
type Config = z.infer<typeof configuracao>
const timeZone = agenda.fuso

function criarCliente(cfg: Config) {
  return calendar({
    version: 'v3',
    timeout: 8 * SEGUNDO,
    auth: new auth.JWT({
      email: cfg.GOOGLE_SA_EMAIL,
      key: cfg.GOOGLE_SA_PRIVATE_KEY,
      scopes: ['https://www.googleapis.com/auth/calendar.readonly'],
    }),
  })
}

/** Lê as janelas de atendimento, recortadas ao período, percorrendo todas as páginas. */
async function listarJanelas(cliente: Cliente, calendarId: string, periodo: Intervalo) {
  const janelas: Intervalo[] = []
  let pageToken: string | undefined
  do {
    const resposta = await cliente.events.list({
      calendarId,
      timeMin: new Date(periodo.inicio).toISOString(),
      timeMax: new Date(periodo.fim).toISOString(),
      timeZone,
      pageToken,
      singleEvents: true,
      showDeleted: false,
      fields: 'nextPageToken,items(start,end,status)',
    })
    for (const item of resposta.data.items ?? []) {
      if (item.status === 'cancelled') continue
      const { start, end } = evento.parse(item)
      const inicio = Math.max(start, periodo.inicio)
      const fim = Math.min(end, periodo.fim)
      if (inicio < fim) janelas.push({ inicio, fim })
    }
    pageToken = resposta.data.nextPageToken ?? undefined
  } while (pageToken)
  return janelas
}

/** Lê só início e fim dos compromissos; a margem inclui a pausa que atravessa o período. */
async function consultarOcupados(cliente: Cliente, ids: string[], periodo: Intervalo) {
  const folga = minutos(agenda.intervaloMinutos)
  const { data } = await cliente.freebusy.query({
    requestBody: {
      timeZone,
      timeMin: new Date(periodo.inicio - folga).toISOString(),
      timeMax: new Date(periodo.fim + folga).toISOString(),
      items: ids.map((id) => ({ id })),
    },
  })
  return ids.flatMap((id) => {
    const resultado = data.calendars?.[id]
    if (!resultado || resultado.errors?.length) throw new Error('Agenda indisponível')
    return z
      .array(compromisso)
      .parse(resultado.busy)
      .map(({ start, end }) => ({ inicio: Date.parse(start), fim: Date.parse(end) }))
  })
}

export async function consultarGoogle(periodo: Intervalo, env: Record<string, string | undefined>) {
  const cfg = configuracao.parse(env)
  const cliente = criarCliente(cfg)
  const janelas = await listarJanelas(cliente, cfg.GCAL_JANELAS_ID, periodo)
  const ocupados = await consultarOcupados(cliente, cfg.GCAL_OCUPADO_IDS, periodo)
  return { janelas, ocupados }
}
