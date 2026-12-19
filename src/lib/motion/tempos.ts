const estilos = getComputedStyle(document.documentElement)
function segundos(token: string) {
  const valor = estilos.getPropertyValue('--' + token).trim()
  return parseFloat(valor) / (valor.endsWith('ms') ? 1000 : 1)
}
export const curta = segundos('dur-rapida'),
  media = segundos('dur-media'),
  longa = segundos('dur-lenta'),
  intervalo = segundos('stagger'),
  respiro = segundos('dur-respiro')
