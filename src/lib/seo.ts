import { site } from '../content/site'
import { tiragens } from '../content/tiragens'
import { preco } from './formatar'

export const origem = new URL(site.dominio ?? site.enderecoVercel).origin
export const absoluto = (caminho: string) => new URL(caminho, origem).href
export const imagem = absoluto('/og-image.png')
export function servico() {
  const valores = tiragens.map((t) => t.precoCentavos)
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.marca,
    url: absoluto('/'),
    image: imagem,
    description: site.descricao,
    telephone: '+' + site.whatsapp,
    sameAs: [site.instagram],
    ...(!site.demonstracao && site.areaAtendida && { areaServed: site.areaAtendida }),
    ...(!site.demonstracao &&
      valores.length > 0 && {
        priceRange: [Math.min(...valores), Math.max(...valores)].map(preco).join(' – '),
      }),
  }
}
