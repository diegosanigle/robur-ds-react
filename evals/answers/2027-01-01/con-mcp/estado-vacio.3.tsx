import { EmptyState } from '@robur-ds/react'

export function HistoryEmpty({ onLogSession }: { onLogSession: () => void }) {
  return (
    <EmptyState
      title="Aún no hay sesiones esta semana"
      description="Registra una sesión y aparecerá aquí en tu historial."
      actionLabel="Registrar sesión"
      onAction={onLogSession}
    />
  )
}
