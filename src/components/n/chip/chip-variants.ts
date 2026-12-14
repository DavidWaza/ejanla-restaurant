import { cva, type VariantProps } from 'class-variance-authority'

/** Toggle pills — filters, branch pickers, booking type. */
export const chipVariants = cva(
  [
    'inline-flex shrink-0 items-center gap-1.5 rounded-full border font-medium whitespace-nowrap',
    'transition-[background-color,color,border-color] duration-200 select-none',
  ],
  {
    variants: {
      surface: { light: '', dark: '' },
      active: { true: '', false: '' },
      size: { sm: 'h-8 px-3 text-[0.8rem]', default: 'h-10 px-4 text-sm' },
    },
    compoundVariants: [
      { surface: 'light', active: false, class: 'border-base-150 bg-base-0 text-base-600 hover:border-base-400 hover:text-base-900' },
      { surface: 'light', active: true, class: 'border-base-900 bg-base-900 text-base-0' },
      { surface: 'dark', active: false, class: 'border-base-0/20 text-base-0/80 hover:border-base-0/50 hover:text-base-0' },
      { surface: 'dark', active: true, class: 'border-accent-500 bg-accent-500 text-base-0' },
    ],
    defaultVariants: { surface: 'light', active: false, size: 'default' },
  },
)

export type ChipVariants = VariantProps<typeof chipVariants>
