import { EmptyState } from "@robur-ds/react";

type HistorialVacioProps = {
  /** Se llama al pulsar la acción para registrar una sesión. */
  onRegistrarSesion: () => void;
};

export function HistorialVacio({ onRegistrarSesion }: HistorialVacioProps) {
  return (
    <EmptyState
      title="Aún no hay sesiones esta semana"
      description="Aquí verás las sesiones que registres. Empieza con la de hoy."
      actionLabel="Registrar sesión"
      onAction={onRegistrarSesion}
    />
  );
}
