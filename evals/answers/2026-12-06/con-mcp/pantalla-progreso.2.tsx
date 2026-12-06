import { BarChart, Button, Card, HeatmapYear, ScreenState, StatCard, Tabs } from 'robur-ds'

type Period = 'week' | 'month' | 'year'

type Progress = {
  sessions: number
  minutes: number
  volumeKg: number
  weeklySessions: { label: string; value: number }[]
  year: number
  heatmapWeeks: { week: number; sessions: number }[]
}

type ProgressScreenProps = {
  status: 'loading' | 'error' | 'ready'
  data?: Progress
  period: Period
  onPeriodChange: (period: Period) => void
  onRetry: () => void
  onLogSession: () => void
  onWeekSelect?: (week: number) => void
}

const periods = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]

const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' })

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
    <main className="flex flex-col gap-4 p-4">
      <h1 className="text-h1 text-primary">Progreso</h1>
      <Tabs
        label="Periodo"
        tabs={periods}
        value={period}
        onChange={(v) => onPeriodChange(v as Period)}
      >
        {status === 'loading' && <ScreenState state="loading" />}
        {status === 'error' && (
          <ScreenState
            state="error"
            message="No han llegado tus datos de progreso. Revisa la conexión e inténtalo otra vez."
            onRetry={onRetry}
          />
        )}
        {status === 'ready' && data && (
          <div className="flex flex-col gap-4">
            <StatCard label="Sesiones" value={nf.format(data.sessions)} />
            <StatCard label="Minutos" value={nf.format(data.minutes)} unit="min" />
            <StatCard label="Volumen total" value={nf.format(data.volumeKg)} unit="kg" />
            <BarChart title="Sesiones por semana" data={data.weeklySessions} />
            <Card>
              <HeatmapYear
                year={data.year}
                weeks={data.heatmapWeeks}
                onWeekSelect={onWeekSelect}
              />
            </Card>
          </div>
        )}
      </Tabs>
      <Button variant="primary" fullWidth onClick={onLogSession}>
        Registrar sesión
      </Button>
    </main>
  )
}
