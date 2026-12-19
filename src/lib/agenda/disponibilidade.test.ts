import { expect, it, vi, beforeEach } from 'vitest'
import { disponibilidade } from './disponibilidade'
import { instanteLocal, gerarHorarios } from './calculo'

const { listar, consultar } = vi.hoisted(() => ({ listar: vi.fn(), consultar: vi.fn() }))
vi.mock('googleapis/build/src/apis/calendar/index.js', () => ({
  auth: { JWT: class {} },
  calendar: () => ({ events: { list: listar }, freebusy: { query: consultar } }),
}))
const dia = '2027-01-12'
const agora = instanteLocal(dia, '10:00')
const env = {
  GOOGLE_SA_EMAIL: 'teste@example.com',
  GOOGLE_SA_PRIVATE_KEY: '-----BEGIN PRIVATE KEY-----\nexemplo\n-----END PRIVATE KEY-----',
  GCAL_JANELAS_ID: 'janelas',
  GCAL_OCUPADO_IDS: 'pessoal, outra',
}
const pedir = (config: Record<string, string> = env, query = 'dias=1') =>
  disponibilidade(new URL('https://example.com/api/disponibilidade?' + query), config, agora)
const evento = {
  summary: 'Sigiloso',
  attendees: [{ email: 'privado@example.com' }],
  start: { dateTime: dia + 'T14:00:00-03:00' },
  end: { dateTime: dia + 'T18:00:00-03:00' },
}
beforeEach(() => {
  vi.resetAllMocks()
  listar.mockResolvedValue({ data: { items: [evento] } })
  consultar.mockResolvedValue({
    data: { calendars: { pessoal: { busy: [] }, outra: { busy: [] } } },
  })
})
it('simula 14 dias sem acessar o Google e sem cache', async () => {
  const r = await pedir({ AGENDA_MOCK: '1' }, '')
  expect(r.headers.get('X-Agenda')).toBe('simulada')
  expect(r.headers.get('Cache-Control')).toBe('no-store')
  expect(await r.json()).toHaveLength(10)
  expect(listar).not.toHaveBeenCalled()
})
it.each(['dias=0', 'dias=15', 'dias=1.5', 'dias=1&dias=2'])('rejeita %s', async (q) => {
  expect((await pedir(env, q)).status).toBe(400)
  expect(listar).not.toHaveBeenCalled()
})
it('não simula em produção quando faltam credenciais', async () => {
  const r = await pedir({ AGENDA_MOCK: '1', VERCEL_ENV: 'production' })
  expect(r.status).toBe(503)
  expect(await r.text()).toBe('')
})
it('consulta recorrências e páginas e expõe somente os intervalos', async () => {
  listar.mockResolvedValueOnce({
    data: { items: [{ ...evento, status: 'cancelled' }], nextPageToken: 'outra' },
  })
  const r = await pedir()
  expect(listar).toHaveBeenLastCalledWith(
    expect.objectContaining({ singleEvents: true, pageToken: 'outra' }),
  )
  expect(r.headers.get('Vercel-CDN-Cache-Control')).toContain('s-maxage=60')
  expect(await r.json()).toEqual([
    { inicio: instanteLocal(dia, '14:00'), fim: instanteLocal(dia, '18:00') },
  ])
})
it('remove um horário ao receber um novo compromisso na segunda agenda', async () => {
  const alvo = instanteLocal(dia, '15:00')
  expect(gerarHorarios(await (await pedir()).json(), 30, agora)).toContain(alvo)
  consultar.mockResolvedValue({
    data: {
      calendars: {
        pessoal: { busy: [] },
        outra: { busy: [{ start: '2027-01-12T18:00:00Z', end: '2027-01-12T19:00:00Z' }] },
      },
    },
  })
  expect(gerarHorarios(await (await pedir()).json(), 30, agora)).not.toContain(alvo)
})
it('limita janela de dia inteiro ao período solicitado', async () => {
  listar.mockResolvedValue({
    data: { items: [{ start: { date: '2027-01-11' }, end: { date: '2027-01-15' } }] },
  })
  expect(await (await pedir()).json()).toEqual([
    { inicio: instanteLocal(dia), fim: instanteLocal('2027-01-13') },
  ])
})
it('falha sem expor detalhes se uma agenda recusar acesso', async () => {
  consultar.mockResolvedValue({
    data: { calendars: { pessoal: { busy: [] }, outra: { errors: [{ reason: 'privado' }] } } },
  })
  const r = await pedir()
  expect(r.status).toBe(503)
  expect(r.headers.get('Cache-Control')).toBe('no-store')
  expect(await r.text()).toBe('')
})
it('impede o cache da consulta de confirmação', async () => {
  const r = await pedir(env, 'dias=1&revalidar=1')
  expect(r.status).toBe(200)
  expect(r.headers.get('Cache-Control')).toBe('no-store')
})
it('usa somente a ocupação local no expediente de teste e impede cache', async () => {
  const dados = {
    captura: agora,
    ocupados: [{ inicio: instanteLocal(dia, '15:00'), fim: instanteLocal(dia, '16:00') }],
  }
  const config = { AGENDA_TESTE_LOCAL: JSON.stringify(dados) }
  const r = await pedir(config)
  expect(r.headers.get('X-Agenda')).toBe('teste-local')
  expect(r.headers.get('Cache-Control')).toBe('private, no-store')
  expect(await r.json()).toEqual([
    { inicio: instanteLocal(dia, '14:00'), fim: instanteLocal(dia, '14:45') },
    { inicio: instanteLocal(dia, '16:15'), fim: instanteLocal(dia, '20:00') },
  ])
  expect(listar).not.toHaveBeenCalled()
  for (const VERCEL_ENV of ['preview', 'production'])
    expect((await pedir({ ...config, VERCEL_ENV })).status).toBe(503)
  expect(
    (await pedir({ AGENDA_TESTE_LOCAL: JSON.stringify({ ...dados, captura: agora - 86400000 }) }))
      .status,
  ).toBe(503)
})
