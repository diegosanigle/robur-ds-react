import { useState } from 'react'
import { SessionLog } from '@robur-ds/react'

const dayTypes = [
  { id: 'push', label: 'Empuje' },
  { id: 'pull', label: 'Tirón' },
  { id: 'legs', label: 'Pierna' },
]

const plan = {
  push: [
    { id: 'flexiones', name: 'Flexiones', target: '3 series × 12 reps', completed: false },
    { id: 'fondos', name: 'Fondos en silla', target: '3 series × 10 reps', completed: false },
  ],
  pull: [
    { id: 'remo', name: 'Remo con mochila', target: '3 series × 12 reps', completed: false },
  ],
  legs: [
    { id: 'sentadillas', name: 'Sentadillas', target: '4 series × 15 reps', completed: false },
  ],
}

export function SessionLogScreen() {
  const [dayType, setDayType] = useState('push')
  const [exercises, setExercises] = useState(plan.push)
  const [saving, setSaving] = useState(false)

  return (
    <main className="bg-page p-4">
      <SessionLog
        dayTypes={dayTypes}
        dayType={dayType}
        onDayTypeChange={(id: string) => {
          setDayType(id)
          setExercises(plan[id as keyof typeof plan])
        }}
        exercises={exercises}
        onExerciseChange={(id: string, completed: boolean) =>
          setExercises((list) => list.map((e) => (e.id === id ? { ...e, completed } : e)))
        }
        onSave={() => {
          setSaving(true)
          setTimeout(() => setSaving(false), 800)
        }}
        saving={saving}
      />
    </main>
  )
}
