import { StatCard } from '@robur-ds/react'

export function WeekSummary() {
  return (
    <section aria-label="Resumen de la semana" className="flex flex-col gap-3">
      <StatCard variant="inverse" label="Sesiones" value="4" />
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Volumen total" value="2.480" unit="kg" />
        <StatCard label="Peso máximo" value="62,5" unit="kg" />
      </div>
    </section>
  )
}
