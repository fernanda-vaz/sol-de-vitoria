import type { APIRoute } from 'astro'
import { getSecret } from 'astro:env/server'
import { disponibilidade } from '../../lib/agenda/disponibilidade'

export const prerender = false
export const GET: APIRoute = ({ url }) =>
  disponibilidade(
    url,
    {
      GOOGLE_SA_EMAIL: getSecret('GOOGLE_SA_EMAIL'),
      GOOGLE_SA_PRIVATE_KEY: getSecret('GOOGLE_SA_PRIVATE_KEY'),
      GCAL_JANELAS_ID: getSecret('GCAL_JANELAS_ID'),
      GCAL_OCUPADO_IDS: getSecret('GCAL_OCUPADO_IDS'),
      AGENDA_TESTE_LOCAL:
        import.meta.env.DEV && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
          ? getSecret('AGENDA_TESTE_LOCAL')
          : undefined,
      AGENDA_MOCK: getSecret('AGENDA_MOCK'),
      VERCEL_ENV: getSecret('VERCEL_ENV'),
    },
    Date.now(),
  )
