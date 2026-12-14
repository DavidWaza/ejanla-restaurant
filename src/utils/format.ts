const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

/** ₦25,000 — Intl renders NGN with the ₦ sign in en-NG. */
export function formatNaira(amount: number): string {
  return naira.format(amount).replace(/^NGN\s?/, '₦')
}

export function formatPriceRange(min: number, max?: number): string {
  return max && max !== min ? `${formatNaira(min)} – ${formatNaira(max)}` : formatNaira(min)
}

const SMALL_WORDS = new Set(['and', 'or', 'with', 'of', 'the', 'a', '&'])

/**
 * The source menu mixes "SEAFOOD RICE BOWL" with "Seafood Boil". Normalise
 * ALL-CAPS names to title case for display; mixed-case names pass through.
 */
export function displayName(name: string): string {
  if (name !== name.toUpperCase()) return name
  return name
    .toLowerCase()
    .split(' ')
    .map((word, i) =>
      i > 0 && SMALL_WORDS.has(word) ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')
}

export function pluralise(count: number, one: string, many = `${one}s`): string {
  return `${count} ${count === 1 ? one : many}`
}
