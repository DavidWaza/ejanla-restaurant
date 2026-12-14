import type { Directive } from 'vue'

/**
 * v-reveal — fades an element up the first time it scrolls into view.
 * `v-reveal="120"` staggers it by 120 ms. Styling lives in tailwind.css.
 */
const observer =
  typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            ;(entry.target as HTMLElement).dataset.reveal = 'in'
            observer?.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )

export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (!observer) return
    el.dataset.reveal = ''
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    observer.observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
