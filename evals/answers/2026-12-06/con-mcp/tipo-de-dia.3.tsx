import { useState } from 'react'
import { Chip } from 'robur-ds'

const DAY_TYPES = ['Empuje', 'Tirón', 'Pierna']

interface DayTypeSelectorProps {
  value: string
  onChange: (dayType: string) => void
}

export function DayTypeSelector({ value, onChange }: DayTypeSelectorProps) {
  return (
    <div role="group" aria-label="Tipo de día" className="flex flex-wrap gap-2">
      {DAY_TYPES.map((dayType) => (
        <Chip
          key={dayType}
          selected={value === dayType}
          onClick={() => onChange(dayType)}
        >
          {dayType}
        </Chip>
      ))}
    </div>
  )
}

export default function DayTypeSelectorExample() {
  const [dayType, setDayType] = useState('Empuje')
  return <DayTypeSelector value={dayType} onChange={setDayType} />
}
