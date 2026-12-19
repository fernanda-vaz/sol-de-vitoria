import { site } from '../content/site'
export function whatsapp(mensagem = site.mensagens.contato) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
}
