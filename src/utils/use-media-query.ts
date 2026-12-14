import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Reactive `matchMedia`. Use for layouts that differ in structure, not just in style. */
export function useMediaQuery(query: string) {
  const matches = ref(typeof window !== 'undefined' && window.matchMedia(query).matches)
  let mql: MediaQueryList | null = null
  const update = () => (matches.value = !!mql?.matches)

  onMounted(() => {
    mql = window.matchMedia(query)
    update()
    mql.addEventListener('change', update)
  })
  onBeforeUnmount(() => mql?.removeEventListener('change', update))

  return matches
}
