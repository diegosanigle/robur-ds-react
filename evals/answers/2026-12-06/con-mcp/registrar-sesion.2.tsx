import { useState } from 'react'
import { SessionLog } from 'robur-ds'

const dayTypes = [
  { value: 'empuje', label: 'Empuje' },
  { value: 'tiron', label: 'Tirón' },
  { value: 'pierna', label: 'Pierna' },
]

const plan = {
  empuje: [
    { id: 'flexiones', name: 'Flexiones', target: '3 series × 12 reps' },
    { id: 'fondos', name: 'Fondos', target: '3 series × 10 reps' },
  ],
  tiron: [{ id: 'remo', name: 'Remo con mochila', target: '4 series × 10 reps' }],
  pierna: [{ id: 'sentadilla', name: 'Sentadilla', target: '4 series × 15 reps' }],
}

export function TodaySession() {
  const [dayType, setDayType] = useState('empuje')
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [saving, setSaving] = useState(false)

  const exercises = plan[dayType as keyof typeof plan].map((e) => ({
    ...e,
    completed: !!done[e.id],
  }))

  return (
    <SessionLog
      dayTypes={dayTypes}
      dayType={dayType}
      onDayTypeChange={setDayType}
      exercises={exercises}
      onExerciseChange={(id: string, completed: boolean) =>
        setDone((d) => ({ ...d, [id]: completed }))
      }
      onSave={async () => {
        setSaving(true)
        setSaving(false)
      }}
      saving={saving}
    />
  )
}
