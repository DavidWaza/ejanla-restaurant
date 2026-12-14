import { defineStore } from 'pinia'
import { computed } from 'vue'
import { getMenuItem, type MenuItem } from '@/features/menu/domain/menu'
import { persistedRef } from './persist'

export interface CartLine {
  itemId: string
  qty: number
}

export interface ResolvedCartLine {
  item: MenuItem
  qty: number
  lineTotal: number
}

const MAX_QTY = 20

function isCartLines(value: unknown): value is CartLine[] {
  return (
    Array.isArray(value) &&
    value.every(
      (l) =>
        typeof l === 'object' &&
        l !== null &&
        typeof (l as CartLine).itemId === 'string' &&
        Number.isInteger((l as CartLine).qty),
    )
  )
}

export const useCartStore = defineStore('cart', () => {
  const lines = persistedRef<CartLine[]>('ejanla:bag', [], isCartLines)

  /** Joined with the menu; lines whose item no longer exists are dropped. */
  const resolved = computed<ResolvedCartLine[]>(() =>
    lines.value.flatMap((line) => {
      const item = getMenuItem(line.itemId)
      return item ? [{ item, qty: line.qty, lineTotal: item.price * line.qty }] : []
    }),
  )

  const count = computed(() => resolved.value.reduce((sum, l) => sum + l.qty, 0))
  const subtotal = computed(() => resolved.value.reduce((sum, l) => sum + l.lineTotal, 0))
  /** Any line priced as a range makes the total a "from" figure. */
  const isEstimate = computed(() => resolved.value.some((l) => l.item.priceMax !== undefined))

  function qtyOf(itemId: string): number {
    return lines.value.find((l) => l.itemId === itemId)?.qty ?? 0
  }

  function add(itemId: string) {
    const line = lines.value.find((l) => l.itemId === itemId)
    if (line) line.qty = Math.min(MAX_QTY, line.qty + 1)
    else lines.value.push({ itemId, qty: 1 })
  }

  function decrement(itemId: string) {
    const line = lines.value.find((l) => l.itemId === itemId)
    if (!line) return
    if (line.qty <= 1) remove(itemId)
    else line.qty -= 1
  }

  function remove(itemId: string) {
    lines.value = lines.value.filter((l) => l.itemId !== itemId)
  }

  function clear() {
    lines.value = []
  }

  return { lines, resolved, count, subtotal, isEstimate, qtyOf, add, decrement, remove, clear }
})
