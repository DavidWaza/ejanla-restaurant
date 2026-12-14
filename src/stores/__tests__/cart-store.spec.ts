import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '../cart-store'

describe('cart store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('adds, increments and totals lines', () => {
    const cart = useCartStore()
    cart.add('grilled-tilapia')
    cart.add('grilled-tilapia')
    cart.add('arabian-tea')
    expect(cart.count).toBe(3)
    expect(cart.subtotal).toBe(25000 * 2 + 6000)
    expect(cart.isEstimate).toBe(false)
  })

  it('removes a line when decremented from one', () => {
    const cart = useCartStore()
    cart.add('shisha')
    cart.decrement('shisha')
    expect(cart.count).toBe(0)
    expect(cart.lines).toEqual([])
  })

  it('treats a price range as an estimate using the lower bound', () => {
    const cart = useCartStore()
    cart.add('prawns-platter')
    expect(cart.subtotal).toBe(30000)
    expect(cart.isEstimate).toBe(true)
  })

  it('ignores items that no longer exist on the menu', () => {
    localStorage.setItem('ejanla:bag', JSON.stringify([{ itemId: 'gone', qty: 2 }, { itemId: 'shisha', qty: 1 }]))
    setActivePinia(createPinia())
    const cart = useCartStore()
    expect(cart.count).toBe(1)
  })
})
