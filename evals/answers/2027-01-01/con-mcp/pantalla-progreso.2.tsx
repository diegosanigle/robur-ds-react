import { Button, Card, BarChart, HeatmapYear, ScreenState, StatCard, Tabs } from '@robur-ds/react'

type Range = 'week' | 'month' | 'year'

type ProgressData = {
  sessions: string
  minutes: string
  volume: string
  sessionsPerWeek: { label: string; value: number }[]
  year: number
  weeks: { week: number; sessions: number; level?: number; rest?: boolean; current?: boolean }[]
}

type ProgressScreenProps = {
  range: Range
  onRangeChange: (range: Range) => void
  status: 'loading' | 'error' | 'ready'
  data?: ProgressData
  onRetry: () => void
  onRegisterSession: () => void
  onWeekSelect?: (week: number) => void
}

const RANGES = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]

export function ProgressScreen({
  range,
  onRangeChange,
  status,
  data,
  onRetry,
  onRegisterSession,
  onWeekSelect,
}: ProgressScreenProps) {
  return (
    <main className="flex flex-col gap-4 bg-page p-4 text-primary">
      <h1 className="text-h2">Progreso</h1>

      <Tabs
        label="Periodo"
        tabs={RANGES}
        value={range}
        onChange={(value) => onRangeChange(value as Range)}
      >
        {status === 'loading' && <ScreenState state="loading" />}

        {status === 'error' && (
          <ScreenState
            state="error"
            message="No han llegado tus datos de progreso. Revisa la conexión y vuelve a intentarlo."
            onRetry={onRetry}
          />
        )}

        {status === 'ready' && data && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-2">
              <StatCard label="Sesiones" value={data.sessions} />
              <StatCard label="Minutos" value={data.minutes} />
              <StatCard label="Volumen" value={data.volume} unit="kg" />
            </div>

            <BarChart title="Sesiones por semana" data={data.sessionsPerWeek} />

            <Card>
              <HeatmapYear year={data.year} weeks={data.weeks} onWeekSelect={onWeekSelect} />
            </Card>
          </div>
        )}
      </Tabs>

      <Button variant="primary" fullWidth onClick={onRegisterSession}>
        Registrar sesión
      </Button>
    </main>
  )
}
