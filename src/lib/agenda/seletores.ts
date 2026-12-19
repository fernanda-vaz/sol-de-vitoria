// Contrato entre a marcação de src/components/Agenda.astro e os scripts que a usam.
export const seletoresAgenda = {
  raiz: '#agenda',
  modalidade: '#modalidade',
  dias: '[data-dias]',
  horas: '[data-horas]',
  aviso: '[role=status]',
  escolhas: '[data-escolhas]',
  alternativa: '[data-alternativa]',
  tentar: '[data-alternativa] button',
  enviar: '[data-envio] button',
  modo: '[data-mock]',
}

/** Evento disparado no documento quando uma tiragem é escolhida fora da Agenda. */
export const TIRAGEM_ESCOLHIDA = 'tiragem-escolhida'
export type DetalheTiragem = { id: string }
