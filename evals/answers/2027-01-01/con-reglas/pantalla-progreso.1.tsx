import {
  BarChart,
  Button,
  HeatmapYear,
  ScreenState,
  StatCard,
  Tabs,
} from "@robur-ds/react";
import type { ComponentProps } from "react";

export type ProgressPeriod = "week" | "month" | "year";

export interface ProgressSummary {
  /** Número de sesiones del periodo. */
  sessions: number;
  /** Minutos totales entrenados en el periodo. */
  minutes: number;
  /** Volumen total levantado, en kg. */
  volumeKg: number;
}

export interface ProgressScreenProps {
  /** Estado de la carga de datos. */
  status: "loading" | "error" | "ready";
  /** Periodo que se está viendo. */
  period: ProgressPeriod;
  /** Se llama al elegir otro periodo. */
  onPeriodChange: (period: ProgressPeriod) => void;
  /** Cifras de resumen del periodo. */
  summary: ProgressSummary;
  /** Sesiones por semana, para la gráfica. */
  weeklySessions: ComponentProps<typeof BarChart>["data"];
  /** Año que muestra el heatmap. */
  year: number;
  /** Una entrada por semana ISO del año. */
  heatmapWeeks: ComponentProps<typeof HeatmapYear>["weeks"];
  /** Abre el registro de una sesión. */
  onRegisterSession: () => void;
  /** Vuelve a pedir los datos cuando no han llegado. */
  onRetry: () => void;
}

const PERIOD_TABS = [
  { value: "week", label: "Semana" },
  { value: "month", label: "Mes" },
  { value: "year", label: "Año" },
];

const formatNumber = (n: number) => n.toLocaleString("es-ES");

export function ProgressScreen({
  status,
  period,
  onPeriodChange,
  summary,
  weeklySessions,
  year,
  heatmapWeeks,
  onRegisterSession,
  onRetry,
}: ProgressScreenProps) {
  if (status !== "ready") {
    return (
      <main className="flex flex-col gap-6 p-4">
        <h1 className="text-h1 text-primary">Progreso</h1>
        <ScreenState status={status} onRetry={onRetry} />
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-6 p-4">
      <h1 className="text-h1 text-primary">Progreso</h1>

      <Tabs
        label="Periodo"
        tabs={PERIOD_TABS}
        value={period}
        onChange={(value: string) => onPeriodChange(value as ProgressPeriod)}
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-2">
            <StatCard
              label="Sesiones"
              value={formatNumber(summary.sessions)}
            />
            <StatCard
              label="Minutos"
              value={formatNumber(summary.minutes)}
              unit="min"
            />
            <StatCard
              label="Volumen total"
              value={formatNumber(summary.volumeKg)}
              unit="kg"
            />
          </div>

          <BarChart title="Sesiones por semana" data={weeklySessions} />
        </div>
      </Tabs>

      <section className="flex flex-col gap-2">
        <h2 className="text-h3 text-primary">Año {year}</h2>
        <HeatmapYear year={year} weeks={heatmapWeeks} />
      </section>

      <Button variant="primary" fullWidth onClick={onRegisterSession}>
        Registrar sesión
      </Button>
    </main>
  );
}
