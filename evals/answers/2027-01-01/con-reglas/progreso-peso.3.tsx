import { LineChart } from "@robur-ds/react";

type Registro = {
  /** Fecha o etiqueta del registro, por ejemplo "12 mar" */
  label: string;
  /** Peso máximo levantado en press banca, en kg */
  value: number;
};

type EvolucionPressBancaProps = {
  /** Registros de press banca, del más antiguo al más reciente */
  registros: Registro[];
};

export function EvolucionPressBanca({ registros }: EvolucionPressBancaProps) {
  const ultimos = registros.slice(-12);

  return (
    <LineChart
      title="Peso máximo en press banca (kg)"
      data={ultimos}
      variant="surface"
      series="primary"
    />
  );
}
