import { BarChart, Button, Card, HeatmapYear, ScreenState, StatCard, Tabs } from '@robur-ds/react'

type Period = 'week' | 'month' | 'year'

type ProgressData = {
  sessions: number
  minutes: number
  volumeKg: number
  sessionsPerWeek: { label: string; value: number }[]
  year: number
  weeks: { week: number; sessions: number }[]
}

type ProgressScreenProps = {
  status: 'loading' | 'error' | 'ready'
  data?: ProgressData
  period: Period
  onPeriodChange: (period: Period) => void
  onRetry: () => void
  onRegisterSession: () => void
}

const PERIODS = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]

const format = new Intl.NumberFormat('es-ES', { useGrouping: true })

export function ProgressScreen({ status, data, period, onPeriodChange, onRetry, onRegisterSession }: ProgressScreenProps) {
  return (
    <main className="flex flex-col gap-4 p-4">
      <h1 className="text-h1 text-primary">Progreso</h1>
      <Tabs label="Periodo" tabs={PERIODS} value={period} onChange={(v) => onPeriodChange(v as Period)}>
        {status === 'loading' && <ScreenState state="loading" />}
        {status === 'error' && (
          <ScreenState
            state="error"
            message="No han llegado tus datos de progreso. Revisa la conexión e inténtalo de nuevo."
            onRetry={onRetry}
          />
        )}
        {status === 'ready' && data && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4">
              <StatCard label="Sesiones" value={format.format(data.sessions)} />
              <StatCard label="Minutos" value={format.format(data.minutes)} unit="min" />
              <StatCard label="Volumen total" value={format.format(data.volumeKg)} unit="kg" />
            </div>
            <BarChart title="Sesiones por semana" data={data.sessionsPerWeek} />
            <Card>
              <HeatmapYear year={data.year} weeks={data.weeks} />
            </Card>
          </div>
        )}
      </Tabs>
      <Button fullWidth onClick={onRegisterSession}>Registrar sesión</Button>
    </main>
  )
}
