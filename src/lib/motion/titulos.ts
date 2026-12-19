import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { entrada, stagger } from './tempos'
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
          stagger,
          duration: entrada,
          ease: 'power3.out',
          scrollTrigger: { trigger: titulo, start: 'top 92%', once: true },
        })
      },
    })
  }
}
