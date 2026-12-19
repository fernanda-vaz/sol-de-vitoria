// Durações em segundos, lidas dos tokens de src/styles/tokens.css.
const estilos = getComputedStyle(document.documentElement)
function segundos(token: string) {
  const valor = estilos.getPropertyValue('--' + token).trim()
  return parseFloat(valor) / (valor.endsWith('ms') ? 1000 : 1)
}
export const rapida = segundos('dur-rapida')
export const media = segundos('dur-media')
export const entrada = segundos('dur-entrada')
export const lenta = segundos('dur-lenta')
export const stagger = segundos('stagger')
export const respiro = segundos('dur-respiro')
