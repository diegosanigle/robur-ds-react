import { LineChart } from '@robur-ds/react'

type Registro = { label: string; value: number }

type PressBancaMaximoProps = {
  registros: Registro[]
}

export function PressBancaMaximo({ registros }: PressBancaMaximoProps) {
  const ultimos = registros.slice(-12)

  return (
    <LineChart
      title="Press banca, peso máximo (kg)"
      data={ultimos}
    />
  )
}
