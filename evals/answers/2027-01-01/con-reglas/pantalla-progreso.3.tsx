import type { ComponentProps } from "react";
import {
  BarChart,
  Button,
  HeatmapYear,
  ScreenState,
  StatCard,
  Tabs,
} from "@robur-ds/react";

export type ProgressRange = "week" | "month" | "year";

export interface ProgressSummary {
  sessions: number;
  minutes: number;
  volumeKg: number;
}

export interface ProgressScreenProps {
  /** Estado de la carga de datos. */
  status: "loading" | "error" | "ready";
  /** Periodo que se está viendo. */
  range: ProgressRange;
  /** Se llama al elegir otro periodo. */
  onRangeChange: (range: ProgressRange) => void;
  /** Cifras de resumen del periodo elegido. */
  summary: ProgressSummary;
  /** Sesiones por semana del periodo elegido. */
  sessionsPerWeek: ComponentProps<typeof BarChart>["data"];
  /** Año del heatmap. */
  year: number;
  /** Una entrada por semana ISO del año. */
  heatmapWeeks: ComponentProps<typeof HeatmapYear>["weeks"];
  /** Se llama al pulsar «Registrar sesión». */
  onRegisterSession: () => void;
  /** Se llama al pulsar «Reintentar» si los datos no llegan. */
  onRetry: () => void;
}

const RANGE_TABS = [
  { value: "week", label: "Semana" },
  { value: "month", label: "Mes" },
  { value: "year", label: "Año" },
];

const number = new Intl.NumberFormat("es-ES", {
  useGrouping: "always",
  maximumFractionDigits: 1,
});

export function ProgressScreen({
  status,
  range,
  onRangeChange,
  summary,
  sessionsPerWeek,
  year,
  heatmapWeeks,
  onRegisterSession,
  onRetry,
}: ProgressScreenProps) {
  if (status !== "ready") {
    return (
      <main className="flex flex-col gap-6 p-4">
        <h1 className="text-h1 text-primary">Progreso</h1>
        <ScreenState loading={status === "loading"} error={status === "error"} onRetry={onRetry} />
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-6 p-4">
      <h1 className="text-h1 text-primary">Progreso</h1>

      <Tabs
        label="Periodo"
        tabs={RANGE_TABS}
        value={range}
        onChange={(value: string) => onRangeChange(value as ProgressRange)}
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Sesiones" value={number.format(summary.sessions)} />
            <StatCard label="Minutos" value={number.format(summary.minutes)} />
            <StatCard label="Volumen total" value={number.format(summary.volumeKg)} unit="kg" />
          </div>

          <BarChart title="Sesiones por semana" data={sessionsPerWeek} />
        </div>
      </Tabs>

      <HeatmapYear year={year} weeks={heatmapWeeks} />

      <Button variant="primary" fullWidth onClick={onRegisterSession}>
        Registrar sesión
      </Button>
    </main>
  );
}
