import { useState } from 'react'
import { Chip } from '@robur-ds/react'

const DAY_TYPES = [
  { value: 'push', label: 'Empuje' },
  { value: 'pull', label: 'Tirón' },
  { value: 'legs', label: 'Pierna' },
] as const

export function DayTypeSelector() {
  const [dayType, setDayType] = useState('push' as (typeof DAY_TYPES)[number]['value'])

  return (
    <div role="group" aria-label="Tipo de día" className="flex flex-wrap gap-2">
      {DAY_TYPES.map(({ value, label }) => (
        <Chip key={value} selected={dayType === value} onClick={() => setDayType(value)}>
          {label}
        </Chip>
      ))}
    </div>
  )
}
