import { StatCard } from "@robur-ds/react";

interface WeekSummaryProps {
  /** Sesiones registradas esta semana. */
  sessions: number;
  /** Volumen total de la semana, en kg. */
  volumeKg: number;
  /** Peso máximo levantado esta semana, en kg. */
  maxWeightKg: number;
}

// de-DE agrupa siempre los miles con punto y usa coma decimal, como pide el formato español.
const formatNumber = (n: number) =>
  n.toLocaleString("de-DE", { maximumFractionDigits: 1 });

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
          label="Volumen total"
          value={formatNumber(volumeKg)}
          unit="kg"
        />
        <StatCard
          label="Peso máximo"
          value={formatNumber(maxWeightKg)}
          unit="kg"
        />
      </div>
    </section>
  );
}
