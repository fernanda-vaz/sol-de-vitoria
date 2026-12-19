export const simbolos = ['lua', 'estrela', 'chave', 'trevo'] as const
export type NomeSimbolo = (typeof simbolos)[number]
