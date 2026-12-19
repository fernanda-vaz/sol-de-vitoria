import { whatsapp } from '../lib/whatsapp'
import { site } from './site.ts'

// TODO Confirmar se existem outros destinos para a bio.
export const links = [
  { titulo: 'Agendar uma leitura', href: '/#agenda', destaque: true },
  { titulo: 'Falar no WhatsApp', href: whatsapp(site.mensagens.bio) },
  { titulo: 'Conhecer as tiragens', href: '/#tiragens' },
  { titulo: 'Minha história', href: '/#sobre' },
  { titulo: 'Instagram', href: site.instagram, rodape: true },
  { titulo: 'Site completo', href: '/', rodape: true },
] as const
