import { BarChart, Button, Card, HeatmapYear, ScreenState, StatCard, Tabs } from 'robur-ds'

export type ProgressPeriod = 'week' | 'month' | 'year'

export interface ProgressData {
  sessions: string
  minutes: string
  volume: string
  weeklySessions: { label: string; value: number }[]
  year: number
  weeks: { week: number; sessions: number }[]
}

export interface ProgressScreenProps {
  status: 'loading' | 'error' | 'ready'
  data?: ProgressData
  period: ProgressPeriod
  onPeriodChange: (period: ProgressPeriod) => void
  onRetry: () => void
  onRegisterSession: () => void
}

export function ProgressScreen({
  status,
  data,
  period,
  onPeriodChange,
  onRetry,
  onRegisterSession,
}: ProgressScreenProps) {
  return (
    <main className="flex flex-col gap-4 p-4 bg-page">
      <h1 className="text-h2 text-primary">Progreso</h1>
      <Tabs
        label="Periodo"
        tabs={[
          { value: 'week', label: 'Semana' },
          { value: 'month', label: 'Mes' },
          { value: 'year', label: 'Año' },
        ]}
        value={period}
        onChange={(value: string) => onPeriodChange(value as ProgressPeriod)}
      >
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
            <StatCard label="Sesiones" value={data.sessions} />
            <StatCard label="Minutos" value={data.minutes} unit="min" />
            <StatCard label="Volumen total" value={data.volume} unit="kg" />
            <BarChart title="Sesiones por semana" data={data.weeklySessions} />
            <Card>
              <HeatmapYear year={data.year} weeks={data.weeks} />
            </Card>
          </div>
        )}
      </Tabs>
      <Button fullWidth onClick={onRegisterSession}>
        Registrar sesión
      </Button>
    </main>
  )
}
