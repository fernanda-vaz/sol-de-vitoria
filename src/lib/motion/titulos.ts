import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { media, intervalo } from './tempos'
export function titulos() {
  for (const titulo of document.querySelectorAll('main h1,main h2,main h3')) {
    SplitText.create(titulo, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 105,
          opacity: 0,
          stagger: intervalo,
          duration: media,
          ease: 'power3.out',
          scrollTrigger: { trigger: titulo, start: 'top 98%', once: true },
        })
      },
    })
  }
}
