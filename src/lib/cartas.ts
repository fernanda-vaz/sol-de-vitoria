import type { ImageMetadata } from 'astro'
import type { NomeCarta } from '../content/cartas'
import chave from '../assets/cartas/chave.jpg'
import estrela from '../assets/cartas/estrela.jpg'
import lua from '../assets/cartas/lua.jpg'
import sol from '../assets/cartas/sol.jpg'
import trevo from '../assets/cartas/trevo.jpg'

export const imagensCartas: Record<NomeCarta, ImageMetadata> = { sol, lua, estrela, chave, trevo }
