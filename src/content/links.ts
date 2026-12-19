import { whatsapp } from '../lib/whatsapp'
import { mensagens } from './mensagens'
import { site } from './site'

type Link = { titulo: string; href: string; destaque?: boolean }

// TODO Confirmar se existem outros destinos para a bio.
export const links: Link[] = [
  { titulo: 'Agendar uma leitura', href: '/#agenda', destaque: true },
  { titulo: 'Falar no WhatsApp', href: whatsapp(mensagens.bio) },
  { titulo: 'Conhecer as tiragens', href: '/#tiragens' },
  { titulo: 'Minha história', href: '/#sobre' },
]

export const rodape = {
  instagram: { titulo: 'Instagram', href: site.instagram },
  site: { titulo: 'Site completo', href: '/' },
}

export const bio = {
  titulo: `${site.nome} · Links | ${site.marca}`,
  descricao:
    'Agende uma leitura de baralho cigano, conheça as tiragens ou fale com Rayssa Vitória pelo WhatsApp.',
  navegacao: 'Links da Rayssa',
  proximo: (dia: string, hora: string, nome: string) =>
    `Próximo horário: ${dia} às ${hora} · ${nome}`,
  caminho: '/links',
}
