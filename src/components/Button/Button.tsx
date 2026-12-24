import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Jerarquía visual. Solo un `primary` por pantalla; `text` es una acción secundaria sin caja. */
  variant?: 'primary' | 'secondary' | 'danger' | 'text'
  /** Ocupa todo el ancho del contenedor. */
  fullWidth?: boolean
  /** Muestra que la acción está en curso y bloquea nuevos clics. */
  loading?: boolean
  children: ReactNode
}

const VARIANTS = {
  primary: 'px-6 py-3.5 bg-action text-on-action',
  secondary: 'px-6 py-3.5 bg-transparent text-primary border border-strong',
  danger: 'px-6 py-3.5 bg-transparent text-danger border border-danger',
  text: 'px-2 py-2 bg-transparent text-action',
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  loading = false,
  type = 'button',
  className = '',
  onClick,
  children,
  ...props
}: ButtonProps) {
  // Al cargar no se usa `disabled`: le quitaría el foco a quien navega con teclado.
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      {...props}
      type={type}
      aria-busy={loading || props['aria-busy']}
      aria-disabled={loading || props['aria-disabled']}
      onClick={handleClick}
      className={[
        'inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-pill wrap-anywhere',
        'text-title transition active:scale-98',
        'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
        'aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:active:scale-100',
        fullWidth ? 'w-full' : '',
        VARIANTS[variant],
        className,
      ].join(' ')}
    >
      {loading ? 'Guardando…' : children}
    </button>
  )
}
