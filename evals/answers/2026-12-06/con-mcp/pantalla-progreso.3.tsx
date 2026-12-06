import { useState } from 'react'
import { BarChart, Button, Card, HeatmapYear, ScreenState, StatCard, Tabs } from 'robur-ds'

type Range = 'week' | 'month' | 'year'

type Summary = { sessions: number; minutes: number; volumeKg: number }
type ProgressData = {
  year: number
  summary: Summary
  weeklySessions: { label: string; value: number }[]
  weeks: { week: number; sessions: number }[]
}

type ProgressScreenProps = {
  range: Range
  onRangeChange: (range: Range) => void
  status: 'loading' | 'error' | 'ready'
  data?: ProgressData
  onRetry: () => void
  onRegisterSession: () => void
}

const RANGES = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]

const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always', maximumFractionDigits: 1 })

export function ProgressScreen({ range, onRangeChange, status, data, onRetry, onRegisterSession }: ProgressScreenProps) {
  const [, setSelectedWeek] = useState<number | null>(null)

  return (
    <main className="flex flex-col gap-4 bg-page p-4">
      <h1 className="text-h2 text-primary">Progreso</h1>

      {status === 'loading' && <ScreenState state="loading" />}

      {status === 'error' && (
        <ScreenState
          state="error"
          message="No han llegado tus datos de progreso. Revisa la conexión y vuelve a intentarlo."
          onRetry={onRetry}
        />
      )}

      {status === 'ready' && data && (
        <>
          <Tabs label="Periodo" tabs={RANGES} value={range} onChange={(v) => onRangeChange(v as Range)}>
            <div className="grid grid-cols-1 gap-4">
              <StatCard label="Sesiones" value={nf.format(data.summary.sessions)} />
              <StatCard label="Minutos" value={nf.format(data.summary.minutes)} unit="min" />
              <StatCard label="Volumen total" value={nf.format(data.summary.volumeKg)} unit="kg" />
            </div>
          </Tabs>

          <BarChart title="Sesiones por semana, últimas 12 semanas" data={data.weeklySessions} />

          <Card>
            <HeatmapYear year={data.year} weeks={data.weeks} onWeekSelect={setSelectedWeek} />
          </Card>
        </>
      )}

      <Button variant="primary" fullWidth onClick={onRegisterSession}>
        Registrar sesión
      </Button>
    </main>
  )
}
