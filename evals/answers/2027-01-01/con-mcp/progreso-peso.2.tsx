import { LineChart } from '@robur-ds/react'

const registros = [
  { label: '12 oct', value: 80 },
  { label: '19 oct', value: 80 },
  { label: '26 oct', value: 82.5 },
  { label: '2 nov', value: 82.5 },
  { label: '9 nov', value: 85 },
  { label: '16 nov', value: 85 },
  { label: '23 nov', value: 87.5 },
  { label: '30 nov', value: 87.5 },
  { label: '7 dic', value: 90 },
  { label: '14 dic', value: 90 },
  { label: '21 dic', value: 92.5 },
  { label: '28 dic', value: 95 },
]

export function PesoMaximoPressBanca() {
  return <LineChart title="Press banca, peso máximo (kg)" data={registros} />
}
