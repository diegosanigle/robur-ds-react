import { LineChart } from 'robur-ds'

const registros = [
  { label: '05/09', value: 60 },
  { label: '12/09', value: 62.5 },
  { label: '19/09', value: 62.5 },
  { label: '26/09', value: 65 },
  { label: '03/10', value: 65 },
  { label: '10/10', value: 67.5 },
  { label: '17/10', value: 67.5 },
  { label: '24/10', value: 70 },
  { label: '31/10', value: 70 },
  { label: '07/11', value: 72.5 },
  { label: '14/11', value: 72.5 },
  { label: '21/11', value: 75 },
]

export function PressBancaMaximo() {
  return <LineChart title="Press banca, peso máximo (kg)" data={registros} />
}
