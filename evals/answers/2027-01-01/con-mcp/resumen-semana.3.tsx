import { StatCard } from '@robur-ds/react'

type WeekSummaryProps = {
  sessions: string
  volume: string
  maxWeight: string
}

export function WeekSummary({ sessions, volume, maxWeight }: WeekSummaryProps) {
  return (
    <section aria-label="Resumen de la semana" className="flex flex-col gap-4">
      <StatCard variant="inverse" label="Sesiones" value={sessions} />
      <StatCard label="Volumen total" value={volume} unit="kg" />
      <StatCard label="Peso máximo" value={maxWeight} unit="kg" />
    </section>
  )
}
