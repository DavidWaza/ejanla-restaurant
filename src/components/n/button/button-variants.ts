import { cva, type VariantProps } from 'class-variance-authority'

/**
 * `color` and `variant` are declared empty and combined in compoundVariants,
 * so they stay orthogonal (ARCHITECTURE.md §4.1).
 */
export const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-semibold',
    'whitespace-nowrap select-none transition-[background-color,color,border-color,transform,box-shadow] duration-200',
    'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500',
  ],
  {
    variants: {
      color: { primary: '', ink: '', cream: '', kelp: '', whatsapp: '' },
      variant: { solid: '', outline: '', ghost: '', link: 'h-auto! border-0 px-0! underline-offset-4 hover:underline' },
      size: {
        sm: 'h-9 px-3.5 text-sm',
        default: 'h-11 px-5 text-[0.95rem]',
        lg: 'h-13 px-7 text-base',
        icon: 'size-10',
        'icon-sm': 'size-8',
      },
      block: { true: 'w-full', false: '' },
    },
    compoundVariants: [
      {
        color: 'primary',
        variant: 'solid',
        class:
          'bg-accent-500 border-accent-500 text-base-0 shadow-[0_8px_24px_-10px_var(--accent-500)] hover:bg-accent-600 hover:border-accent-600',
      },
      { color: 'primary', variant: 'outline', class: 'border-accent-500 text-accent-600 hover:bg-accent-50' },
      { color: 'primary', variant: 'ghost', class: 'border-transparent text-accent-600 hover:bg-accent-50' },
      { color: 'primary', variant: 'link', class: 'text-accent-600' },

      { color: 'ink', variant: 'solid', class: 'bg-base-900 border-base-900 text-base-0 hover:bg-base-600' },
      { color: 'ink', variant: 'outline', class: 'border-base-900/25 text-base-900 hover:border-base-900 hover:bg-base-0' },
      { color: 'ink', variant: 'ghost', class: 'border-transparent text-base-900 hover:bg-base-100' },
      { color: 'ink', variant: 'link', class: 'text-base-900' },

      { color: 'cream', variant: 'solid', class: 'bg-base-50 border-base-50 text-base-900 hover:bg-base-0' },
      { color: 'cream', variant: 'outline', class: 'border-base-0/30 text-base-0 hover:border-base-0 hover:bg-base-0/10' },
      { color: 'cream', variant: 'ghost', class: 'border-transparent text-base-0 hover:bg-base-0/10' },
      { color: 'cream', variant: 'link', class: 'text-base-0' },

      { color: 'kelp', variant: 'solid', class: 'bg-green-500 border-green-500 text-base-0 hover:bg-green-600' },
      { color: 'kelp', variant: 'outline', class: 'border-green-500 text-green-600 hover:bg-green-50' },

      { color: 'whatsapp', variant: 'solid', class: 'bg-green-600 border-green-600 text-base-0 hover:bg-flow-s2' },
    ],
    defaultVariants: { color: 'primary', variant: 'solid', size: 'default', block: false },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
