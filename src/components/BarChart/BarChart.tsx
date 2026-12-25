import { useLayoutEffect, useRef, useState } from 'react'
import { Card } from '../Card'

export interface BarChartProps {
  /** Qué mide la gráfica. Es su título visible y su nombre. */
  title: string
  /** Una barra por elemento, en orden: la etiqueta va debajo y la cifra encima. */
  data: { label: string; value: number }[]
  /** `surface` es la tarjeta normal; `inverse` es la destacada oscura, máximo una por pantalla. */
  variant?: 'surface' | 'inverse'
  /** Color de las barras: serie principal o segunda serie (solo en `inverse`). */
  series?: 'primary' | 'secondary'
}

const SERIES = { primary: 'bg-data-1', secondary: 'bg-data-2' }
const number = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1, useGrouping: true })
const whole = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0, useGrouping: true })

/** La unidad para abreviar la gráfica entera, según la barra más alta. Por debajo de mil no hay. */
function unitFor(max: number) {
  if (max >= 999_500) return { size: 1_000_000, label: 'En millones' }
  return max >= 1000 ? { size: 1000, label: 'En miles' } : null
}

/** La cifra en esa unidad, con un decimal solo por debajo de diez: «2,5», «13». */
function short(value: number, size: number) {
  const n = value / size
  return (n < 9.95 ? number : whole).format(n)
}

export function BarChart({ title, data, variant = 'surface', series = 'primary' }: BarChartProps) {
  const muted = variant === 'inverse' ? 'text-on-inverse-muted' : 'text-tertiary'
  const max = Math.max(...data.map((d) => d.value), 0) || 1
  const unit = unitFor(max)
  const longest = data.map((d) => number.format(d.value)).reduce((a, b) => (b.length > a.length ? b : a), '')
  const plot = useRef<HTMLDivElement>(null)
  const widest = useRef<HTMLSpanElement>(null)
  const [tight, setTight] = useState(false)
  const compact = tight ? unit : null
  const empty = data.length === 0

  // Las cifras caben si la más larga no es más ancha que una barra.
  useLayoutEffect(() => {
    const column = plot.current?.firstElementChild
    const figure = widest.current
    if (!column || !figure) return
    const measure = () => setTight(figure.getBoundingClientRect().width > column.getBoundingClientRect().width)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(column)
    observer.observe(figure)
    return () => observer.disconnect()
  }, [empty])

  return (
    <Card variant={variant}>
      <figure aria-label={title} className="flex flex-col gap-3">
        <figcaption className={`text-title ${muted}`}>
          {title}
          {compact && (
            <span aria-hidden="true" className="block text-label">
              {compact.label}
            </span>
          )}
        </figcaption>
        <div ref={plot} aria-hidden="true" className="flex h-40 items-end gap-1 pt-5">
          {data.map((d, i) => (
            <div key={i} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
              <span className={`text-label tabular-nums ${muted}`}>
                {d.value > 0 ? (compact ? short(d.value, compact.size) : number.format(d.value)) : ''}
              </span>
              <span
                className={`w-full shrink-0 rounded-t-xs ${SERIES[series]}`}
                style={{ height: `${(d.value / max) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="flex gap-1">
          {data.map((d, i) => (
            <span key={i} className={`min-w-0 flex-1 truncate text-center text-label tabular-nums ${muted}`}>
              {d.label}
            </span>
          ))}
        </div>
        <span ref={widest} aria-hidden="true" className="invisible absolute text-label whitespace-nowrap tabular-nums">
          {longest}
        </span>
        <table className="sr-only">
          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <th scope="row">{d.label}</th>
                <td>{number.format(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </Card>
  )
}
