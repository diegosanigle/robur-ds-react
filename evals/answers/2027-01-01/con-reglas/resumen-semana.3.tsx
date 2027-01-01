import { StatCard } from "@robur-ds/react";

export interface WeekSummaryProps {
  /** Número de sesiones registradas esta semana. */
  sessions: number;
  /** Volumen total de la semana, en kg. */
  volumeKg: number;
  /** Peso máximo levantado esta semana, en kg. */
  maxWeightKg: number;
}

const formatNumber = (n: number) =>
  new Intl.NumberFormat("es-ES", {
    useGrouping: "always",
    maximumFractionDigits: 1,
  }).format(n);

export function WeekSummary({ sessions, volumeKg, maxWeightKg }: WeekSummaryProps) {
  return (
    <section aria-labelledby="week-summary-title" className="flex flex-col gap-4">
      <h2 id="week-summary-title" className="text-h2 text-primary">
        Resumen de la semana
      </h2>
      <StatCard
        variant="inverse"
        label="Sesiones"
        value={formatNumber(sessions)}
      />
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          variant="surface"
          label="Volumen total"
          value={formatNumber(volumeKg)}
          unit="kg"
        />
        <StatCard
          variant="surface"
          label="Peso máximo"
          value={formatNumber(maxWeightKg)}
          unit="kg"
        />
      </div>
    </section>
  );
}
