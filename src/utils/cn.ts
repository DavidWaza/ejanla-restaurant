import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * The one helper every component needs (ARCHITECTURE.md §4.2).
 * Later classes win by Tailwind semantics, so a caller passing `py-2`
 * genuinely replaces a default `py-6`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
