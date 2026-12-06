import { LineChart } from 'robur-ds'

type Registro = { label: string; value: number }

const registros: Registro[] = [
  { label: '05/09', value: 80 },
  { label: '12/09', value: 80 },
  { label: '19/09', value: 82.5 },
  { label: '26/09', value: 82.5 },
  { label: '03/10', value: 85 },
  { label: '10/10', value: 85 },
  { label: '17/10', value: 87.5 },
  { label: '24/10', value: 87.5 },
  { label: '31/10', value: 90 },
  { label: '07/11', value: 90 },
  { label: '14/11', value: 92.5 },
  { label: '21/11', value: 95 },
]

export function PesoMaximoPressBanca() {
  return <LineChart title="Press banca, peso máximo (kg)" data={registros} />
}
