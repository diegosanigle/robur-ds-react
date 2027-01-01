import { useState } from 'react';
import {
  BarChart,
  Button,
  HeatmapYear,
  ScreenState,
  StatCard,
  Tabs,
} from '@robur-ds/react';

type Period = 'week' | 'month' | 'year';

type ProgressData = {
  sessions: number;
  minutes: number;
  volumeKg: number;
  sessionsPerWeek: { label: string; value: number }[];
  year: number;
  heatmapWeeks: React.ComponentProps<typeof HeatmapYear>['weeks'];
};

type ProgressScreenProps = {
  /** Estado de la carga de datos. */
  status: 'loading' | 'error' | 'ready';
  /** Datos del periodo elegido; solo se usan cuando status es ready. */
  data?: ProgressData;
  /** Periodo que se está viendo. */
  period: Period;
  /** Se llama al elegir otro periodo. */
  onPeriodChange: (period: Period) => void;
  /** Se llama al pulsar Registrar sesión. */
  onLogSession: () => void;
  /** Se llama al pulsar Reintentar cuando los datos no han llegado. */
  onRetry: () => void;
};

const PERIODS = [
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
];

const formatNumber = (n: number) =>
  new Intl.NumberFormat('es-ES', { useGrouping: 'always', maximumFractionDigits: 1 }).format(n);

export function ProgressScreen({
  status,
  data,
  period,
  onPeriodChange,
  onLogSession,
  onRetry,
}: ProgressScreenProps) {
  if (status === 'loading') {
    return <ScreenState state="loading" />;
  }

  if (status === 'error' || !data) {
    return <ScreenState state="error" onRetry={onRetry} />;
  }

  return (
    <main className="flex flex-col gap-6 p-4">
      <h1 className="text-h1 text-primary">Progreso</h1>

      <Tabs
        label="Periodo"
        tabs={PERIODS}
        value={period}
        onChange={(value: string) => onPeriodChange(value as Period)}
      >
        <div className="flex flex-col gap-6">
          <section aria-label="Resumen" className="grid grid-cols-3 gap-3">
            <StatCard label="Sesiones" value={formatNumber(data.sessions)} />
            <StatCard label="Minutos" value={formatNumber(data.minutes)} unit="min" />
            <StatCard label="Volumen total" value={formatNumber(data.volumeKg)} unit="kg" />
          </section>

          <BarChart title="Sesiones por semana" data={data.sessionsPerWeek} />

          <HeatmapYear year={data.year} weeks={data.heatmapWeeks} />
        </div>
      </Tabs>

      <Button variant="primary" fullWidth onClick={onLogSession}>
        Registrar sesión
      </Button>
    </main>
  );
}
