import { useState } from 'react'
import { SessionLog } from '@robur-ds/react'

const dayTypes = [
  { id: 'empuje', label: 'Empuje' },
  { id: 'tiron', label: 'Tirón' },
  { id: 'pierna', label: 'Pierna' },
]

const exercisesByDay: Record<string, { id: string; name: string; target: string }[]> = {
  empuje: [
    { id: 'flexiones', name: 'Flexiones', target: '3 series × 12 reps' },
    { id: 'fondos', name: 'Fondos en silla', target: '3 series × 10 reps' },
  ],
  tiron: [
    { id: 'remo', name: 'Remo con mochila', target: '3 series × 12 reps' },
    { id: 'superman', name: 'Superman', target: '3 series × 15 reps' },
  ],
  pierna: [
    { id: 'sentadillas', name: 'Sentadillas', target: '4 series × 15 reps' },
    { id: 'zancadas', name: 'Zancadas', target: '3 series × 12 reps' },
  ],
}

export function TodaySession() {
  const [dayType, setDayType] = useState('empuje')
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [saving, setSaving] = useState(false)

  const exercises = exercisesByDay[dayType].map((e) => ({
    ...e,
    completed: !!done[e.id],
  }))

  const handleSave = async () => {
    setSaving(true)
    try {
      // Aquí va la llamada que guarda la sesión.
      await Promise.resolve()
    } finally {
      setSaving(false)
    }
  }

  return (
    <SessionLog
      dayTypes={dayTypes}
      dayType={dayType}
      onDayTypeChange={setDayType}
      exercises={exercises}
      onExerciseChange={(id: string, completed: boolean) =>
        setDone((d) => ({ ...d, [id]: completed }))
      }
      onSave={handleSave}
      saving={saving}
    />
  )
}
