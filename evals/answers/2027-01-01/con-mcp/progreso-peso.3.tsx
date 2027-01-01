import { LineChart } from '@robur-ds/react'

type BenchRecord = { date: string; maxWeight: number }

type BenchPressProgressProps = {
  records: BenchRecord[]
}

export function BenchPressProgress({ records }: BenchPressProgressProps) {
  const data = records.slice(-12).map((record) => ({
    label: record.date,
    value: record.maxWeight,
  }))

  return <LineChart title="Press banca, peso máximo (kg)" data={data} />
}
