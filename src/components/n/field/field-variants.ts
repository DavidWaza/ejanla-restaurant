import { cva, type VariantProps } from 'class-variance-authority'

/** Shared by NInput, NSelect and NTextarea so every control lines up. */
export const controlVariants = cva(
  [
    // min-w-0: native controls (iOS date inputs especially) must never widen their container
    'w-full min-w-0 max-w-full rounded-lg border bg-base-0 px-3.5 text-[0.95rem] text-base-900 placeholder:text-base-400',
    'transition-[border-color,box-shadow] duration-150 outline-none',
    'focus:border-accent-500 focus:shadow-[0_0_0_4px_var(--accent-100)]',
    'disabled:opacity-50 aria-invalid:border-red-500',
  ],
  {
    variants: {
      size: { default: 'h-12', sm: 'h-10 text-sm' },
      tone: { default: 'border-base-150', subtle: 'border-transparent bg-base-50' },
    },
    defaultVariants: { size: 'default', tone: 'default' },
  },
)

export type ControlVariants = VariantProps<typeof controlVariants>
