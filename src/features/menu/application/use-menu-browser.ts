import { computed, ref } from 'vue'
import { displayName } from '@/utils/format'
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuCategoryId,
  type MenuItem,
} from '../domain/menu'

export type CategoryFilter = MenuCategoryId | 'all'

export interface MenuGroup {
  category: MenuCategory
  items: MenuItem[]
}

/** Plain reactive state over the menu; no DOM, no stores. */
export function useMenuBrowser() {
  const activeCategory = ref<CategoryFilter>('all')
  const query = ref('')

  const normalisedQuery = computed(() => query.value.trim().toLowerCase())

  function matches(item: MenuItem): boolean {
    const q = normalisedQuery.value
    if (!q) return true
    return [displayName(item.name), item.description ?? ''].join(' ').toLowerCase().includes(q)
  }

  const groups = computed<MenuGroup[]>(() =>
    MENU_CATEGORIES.filter((c) => activeCategory.value === 'all' || c.id === activeCategory.value)
      .map((category) => ({
        category,
        items: MENU_ITEMS.filter((item) => item.category === category.id && matches(item)),
      }))
      .filter((g) => g.items.length > 0),
  )

  const resultCount = computed(() => groups.value.reduce((n, g) => n + g.items.length, 0))

  /** Flat matches across every category, for search on small screens. */
  const searchResults = computed(() => (normalisedQuery.value ? MENU_ITEMS.filter(matches) : []))

  const featured = MENU_ITEMS.filter((item) => item.tags.includes('featured'))

  function itemsIn(categoryId: MenuCategoryId): MenuItem[] {
    return MENU_ITEMS.filter((item) => item.category === categoryId)
  }

  const categoryCounts = computed(() => {
    const counts = new Map<CategoryFilter, number>([['all', MENU_ITEMS.length]])
    for (const c of MENU_CATEGORIES) counts.set(c.id, MENU_ITEMS.filter((i) => i.category === c.id).length)
    return counts
  })

  function selectCategory(id: CategoryFilter) {
    activeCategory.value = id
  }

  function reset() {
    activeCategory.value = 'all'
    query.value = ''
  }

  return {
    activeCategory,
    query,
    groups,
    resultCount,
    categoryCounts,
    searchResults,
    featured,
    itemsIn,
    selectCategory,
    reset,
  }
}
