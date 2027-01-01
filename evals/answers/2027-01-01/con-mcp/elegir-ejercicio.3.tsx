import { useState } from 'react'
import { Select } from '@robur-ds/react'

type Exercise = { id: string; name: string }

export function SessionExerciseSelect({ exercises }: { exercises: Exercise[] }) {
  const [value, setValue] = useState('')
  return (
    <Select
      label="Ejercicio de la sesión"
      placeholder="Elige un ejercicio"
      hint="Tienes 40 ejercicios guardados."
      options={exercises.map((e) => ({ value: e.id, label: e.name }))}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}
