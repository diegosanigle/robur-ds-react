import { useId, useRef } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

export interface TabsProps {
  /** Nombre del grupo de pestañas para lectores de pantalla. */
  label: string
  /** Las pestañas, en orden. Entre dos y cuatro. */
  tabs: { value: string; label: string }[]
  /** Valor de la pestaña activa. */
  value: string
  /** Se llama con el valor de la pestaña elegida. */
  onChange: (value: string) => void
  /** Contenido de la pestaña activa. */
  children?: ReactNode
}

export function Tabs({ label, tabs, value, onChange, children }: TabsProps) {
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const index = tabs.findIndex((tab) => tab.value === value)

  // Patrón de pestañas de WAI-ARIA: las flechas mueven el foco y la selección a la vez.
  function onKeyDown(event: KeyboardEvent) {
    // Con Alt, Ctrl o Cmd, la flecha es del navegador: por ejemplo, volver atrás.
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: index > 0 ? index - 1 : tabs.length - 1,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onChange(tabs[next].value)
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div className="flex flex-col gap-4">
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex gap-1 rounded-pill bg-surface p-1">
        {tabs.map((tab, i) => {
          const active = i === index
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={active}
              aria-controls={active && children ? `${id}-panel` : undefined}
              // Sin ninguna activa, se entra por la primera.
              tabIndex={i === Math.max(index, 0) ? 0 : -1}
              onClick={() => onChange(tab.value)}
              className={[
                'min-h-11 min-w-0 flex-1 wrap-break-word rounded-pill px-2 py-1 text-control transition duration-fast ease-standard active:scale-95',
                active ? 'bg-selected text-on-selected' : 'text-tertiary',
              ].join(' ')}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {children ? (
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={index < 0 ? undefined : `${id}-tab-${index}`} tabIndex={0}>
          {children}
        </div>
      ) : null}
    </div>
  )
}
