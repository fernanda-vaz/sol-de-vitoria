import { gsap } from 'gsap'
import { media, intervalo, curta } from './tempos'
export function horarios(signal: AbortSignal) {
  const grupo = document.querySelector<HTMLElement>('[data-horas]')!
  const observer = new MutationObserver(() => {
    if (grupo.children.length)
      gsap.from(grupo.children, {
        yPercent: 35,
        opacity: 0,
        stagger: intervalo,
        duration: media,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
  })
  observer.observe(grupo, { childList: true })
  grupo.addEventListener(
    'change',
    (e) => {
      const label = (e.target as HTMLInputElement).parentElement!
      gsap.fromTo(
        label,
        { rotationY: -90 },
        { rotationY: 0, duration: curta, clearProps: 'transform' },
      )
    },
    { signal },
  )
  signal.addEventListener('abort', () => {
    observer.disconnect()
    gsap.killTweensOf(grupo.children)
    gsap.set(grupo.children, { clearProps: 'transform,opacity' })
  })
}
