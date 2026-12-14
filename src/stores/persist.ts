import { ref, watch, type Ref } from 'vue'

/**
 * A ref mirrored to localStorage (ARCHITECTURE.md §13: "survives reload,
 * per-user preference"). `validate` guards against stale or hand-edited data.
 */
export function persistedRef<T>(key: string, fallback: T, validate: (v: unknown) => v is T): Ref<T> {
  let initial = fallback
  try {
    const raw = localStorage.getItem(key)
    if (raw !== null) {
      const parsed: unknown = JSON.parse(raw)
      if (validate(parsed)) initial = parsed
    }
  } catch {
    // private mode or corrupt JSON: start fresh
  }

  const state = ref(initial) as Ref<T>
  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // storage full or unavailable; the in-memory state still works
      }
    },
    { deep: true },
  )
  return state
}
