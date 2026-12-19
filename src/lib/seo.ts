import { site } from '../content/site'
import { tiragens } from '../content/tiragens'

export const origem = new URL(site.dominio ?? site.enderecoVercel).origin
export const absoluto = (caminho: string) => new URL(caminho, origem).href
export const imagem = absoluto('/og-image.png')
export function servico() {
  const preco = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
  const valores = tiragens.map((t) => t.precoCentavos / 100)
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
        priceRange: [Math.min(...valores), Math.max(...valores)]
          .map((v) => preco.format(v))
          .join(' – '),
      }),
  }
}
