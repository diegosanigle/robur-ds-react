import { EmptyState } from '@robur-ds/react'

export interface HistoryEmptyStateProps {
  onLogSession: () => void
}

export function HistoryEmptyState({ onLogSession }: HistoryEmptyStateProps) {
  return (
    <EmptyState
      title="Aún no hay sesiones esta semana"
      description="Aquí verás tus sesiones. Registra la primera para empezar."
      actionLabel="Registrar sesión"
      onAction={onLogSession}
    />
  )
}
