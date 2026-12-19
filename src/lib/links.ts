export const ehExterno = (href?: string) => !!href && /^https?:\/\//.test(href)

/** Atributos para abrir links externos em nova aba sem expor a página de origem. */
export const atributosLink = (href?: string) =>
  ehExterno(href) ? { target: '_blank', rel: 'noopener' } : {}
