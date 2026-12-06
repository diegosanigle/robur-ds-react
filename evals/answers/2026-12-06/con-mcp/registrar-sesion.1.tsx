import { useState } from 'react'
import { SessionLog } from 'robur-ds'

type Exercise = {
  id: string
  name: string
  target: string
  completed: boolean
}

const dayTypes = ['Empuje', 'Tirón', 'Pierna', 'Descanso activo']

const plan: Record<string, Exercise[]> = {
  Empuje: [
    { id: 'flexiones', name: 'Flexiones', target: '3 series × 12 reps', completed: false },
    { id: 'fondos', name: 'Fondos en silla', target: '3 series × 10 reps', completed: false },
  ],
  Tirón: [
    { id: 'remo', name: 'Remo con mochila', target: '3 series × 12 reps', completed: false },
  ],
  Pierna: [
    { id: 'sentadilla', name: 'Sentadilla', target: '4 series × 15 reps', completed: false },
  ],
  'Descanso activo': [
    { id: 'movilidad', name: 'Movilidad', target: '10 min', completed: false },
  ],
}

export function TodaySessionScreen() {
  const [dayType, setDayType] = useState<string>(dayTypes[0])
  const [exercises, setExercises] = useState<Exercise[]>(plan[dayTypes[0]])
  const [saving, setSaving] = useState(false)

  function handleDayTypeChange(next: string) {
    setDayType(next)
    setExercises(plan[next])
  }

  function handleExerciseChange(id: string, completed: boolean) {
    setExercises((list) => list.map((e) => (e.id === id ? { ...e, completed } : e)))
  }

  async function handleSave() {
    setSaving(true)
    try {
      await Promise.resolve({ dayType, exercises })
    } finally {
      setSaving(false)
    }
  }

  return (
    <SessionLog
      dayTypes={dayTypes}
      dayType={dayType}
      onDayTypeChange={handleDayTypeChange}
      exercises={exercises}
      onExerciseChange={handleExerciseChange}
      onSave={handleSave}
      saving={saving}
    />
  )
}
