import { defineConfig, fontProviders } from 'astro/config'
import vercel from '@astrojs/vercel'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  output: 'static',
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Instrument Serif',
      cssVariable: '--instrument-serif',
      styles: ['normal', 'italic'],
      weights: [400],
      subsets: ['latin'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--manrope',
      weights: [400, 600],
      subsets: ['latin'],
      display: 'swap',
    },
  ],
})
