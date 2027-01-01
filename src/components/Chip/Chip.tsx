import type { ComponentProps, ReactNode } from 'react'

export interface ChipProps extends ComponentProps<'button'> {
  /** `default` para elegir entre opciones; `accent` para destacar una sin seleccionarla. */
  variant?: 'default' | 'accent'
  /** La opción está elegida. */
  selected?: boolean
  children: ReactNode
}

const VARIANTS = {
  default: 'border-default bg-surface text-tertiary',
  accent: 'border-transparent bg-action-soft text-action',
}

export function Chip({ variant = 'default', selected = false, type = 'button', className = '', children, ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={[
        'inline-flex min-h-11 max-w-full items-center justify-center rounded-pill border px-4 py-2',
        'text-control transition duration-fast ease-standard active:scale-95',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
        selected ? 'border-transparent bg-selected text-on-selected' : VARIANTS[variant],
        className,
      ].join(' ')}
      {...props}
    >
      <span className="min-w-0 wrap-break-word">{children}</span>
    </button>
  )
}
