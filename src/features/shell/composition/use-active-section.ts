import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Scroll-spy: which of `ids` is currently the main thing on screen, and
 * whether the dark hero has scrolled out from under the header.
 */
export function useActiveSection(ids: readonly string[], heroId = 'top') {
  const active = ref<string | null>(null)
  const pastHero = ref(false)
  const scrolled = ref(false)
  let observer: IntersectionObserver | null = null

  function onScroll() {
    const hero = document.getElementById(heroId)
    const headerH = 72
    scrolled.value = window.scrollY > 24
    pastHero.value = hero ? hero.getBoundingClientRect().bottom <= headerH : scrolled.value
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active.value = e.target.id
      },
      // a thin band a third of the way down the viewport
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const id of [...ids, heroId, 'book']) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    observer?.disconnect()
  })

  return { active, pastHero, scrolled }
}
