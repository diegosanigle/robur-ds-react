import { EmptyState } from 'robur-ds'

export interface HistoryEmptyStateProps {
  onRegisterSession: () => void
}

export function HistoryEmptyState({ onRegisterSession }: HistoryEmptyStateProps) {
  return (
    <EmptyState
      title="Aún no hay sesiones esta semana"
      description="Aquí verás tus sesiones. Registra la primera para empezar el historial."
      actionLabel="Registrar sesión"
      onAction={onRegisterSession}
    />
  )
}
