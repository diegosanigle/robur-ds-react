import { Chip } from 'robur-ds'

type DayType = 'push' | 'pull' | 'legs'

const dayTypes: { value: DayType; label: string }[] = [
  { value: 'push', label: 'Empuje' },
  { value: 'pull', label: 'Tirón' },
  { value: 'legs', label: 'Pierna' },
]

interface DayTypeSelectorProps {
  value: DayType
  onChange: (value: DayType) => void
}

export function DayTypeSelector({ value, onChange }: DayTypeSelectorProps) {
  return (
    <div role="group" aria-label="Tipo de día" className="flex flex-wrap gap-2">
      {dayTypes.map((dayType) => (
        <Chip
          key={dayType.value}
          selected={value === dayType.value}
          onClick={() => onChange(dayType.value)}
        >
          {dayType.label}
        </Chip>
      ))}
    </div>
  )
}
