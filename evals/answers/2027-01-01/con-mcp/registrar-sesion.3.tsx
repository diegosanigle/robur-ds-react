import { useState } from 'react'
import { SessionLog } from '@robur-ds/react'

const DAY_TYPES = [
  { id: 'empuje', label: 'Empuje' },
  { id: 'tiron', label: 'Tirón' },
  { id: 'pierna', label: 'Pierna' },
]

const PLAN = {
  empuje: [
    { id: 'flexiones', name: 'Flexiones', target: '3 series × 12 reps' },
    { id: 'fondos', name: 'Fondos en silla', target: '3 series × 10 reps' },
  ],
  tiron: [
    { id: 'remo', name: 'Remo con mochila', target: '3 series × 12 reps' },
  ],
  pierna: [
    { id: 'sentadillas', name: 'Sentadillas', target: '4 series × 15 reps' },
  ],
}

export function TodaySession() {
  const [dayType, setDayType] = useState('empuje')
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [saving, setSaving] = useState(false)

  const exercises = PLAN[dayType as keyof typeof PLAN].map((e) => ({
    ...e,
    completed: !!done[e.id],
  }))

  return (
    <SessionLog
      dayTypes={DAY_TYPES}
      dayType={dayType}
      onDayTypeChange={setDayType}
      exercises={exercises}
      onExerciseChange={(id: string, completed: boolean) =>
        setDone((d) => ({ ...d, [id]: completed }))
      }
      onSave={() => setSaving(true)}
      saving={saving}
    />
  )
}
