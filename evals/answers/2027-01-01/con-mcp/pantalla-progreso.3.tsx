import { Button, Card, Tabs, StatCard, BarChart, HeatmapYear, ScreenState } from '@robur-ds/react'

type Period = 'week' | 'month' | 'year'

type ProgressData = {
  sessions: string
  minutes: string
  volume: string
  weeklySessions: { label: string; value: number }[]
  year: number
  weeks: { week: number; sessions: number; level?: number; rest?: boolean; current?: boolean }[]
}

type ProgressScreenProps = {
  status: 'loading' | 'error' | 'ready'
  data?: ProgressData
  period: Period
  onPeriodChange: (period: Period) => void
  onRetry: () => void
  onLogSession: () => void
  onWeekSelect?: (week: number) => void
}

const PERIODS = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]

export function ProgressScreen({
  status,
  data,
  period,
  onPeriodChange,
  onRetry,
  onLogSession,
  onWeekSelect,
}: ProgressScreenProps) {
  return (
    <main className="flex flex-col gap-5 bg-page p-5">
      <h1 className="text-h2 text-primary">Progreso</h1>
      <Tabs label="Periodo" tabs={PERIODS} value={period} onChange={(v) => onPeriodChange(v as Period)}>
        {status === 'loading' && <ScreenState state="loading" />}
        {status === 'error' && (
          <ScreenState
            state="error"
            message="No han llegado tus datos. Revisa la conexión y vuelve a intentarlo."
            onRetry={onRetry}
          />
        )}
        {status === 'ready' && data && (
          <div className="flex flex-col gap-4">
            <StatCard variant="inverse" label="Sesiones" value={data.sessions} />
            <StatCard label="Minutos" value={data.minutes} unit="min" />
            <StatCard label="Volumen total" value={data.volume} unit="kg" />
            <BarChart title="Sesiones por semana, últimas 12 semanas" data={data.weeklySessions} />
            <Card>
              <HeatmapYear year={data.year} weeks={data.weeks} onWeekSelect={onWeekSelect} />
            </Card>
          </div>
        )}
      </Tabs>
      <Button fullWidth onClick={onLogSession}>Registrar sesión</Button>
    </main>
  )
}
