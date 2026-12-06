import { EmptyState } from 'robur-ds'

export function HistoryEmptyWeek({ onLogSession }: { onLogSession: () => void }) {
  return (
    <EmptyState
      title="Aún no hay sesiones esta semana"
      description="Aquí verás las sesiones que registres. Empieza con la de hoy."
      actionLabel="Registrar sesión"
      onAction={onLogSession}
    />
  )
}
