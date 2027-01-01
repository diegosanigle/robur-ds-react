import { useState } from 'react'
import { Select } from '@robur-ds/react'

type Exercise = { id: string; name: string }

export function ExercisePicker({ exercises }: { exercises: Exercise[] }) {
  const [value, setValue] = useState('')
  return (
    <Select
      label="Ejercicio de la sesión"
      placeholder="Elige un ejercicio"
      hint="Entre tus ejercicios guardados"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      options={exercises.map((x) => ({ value: x.id, label: x.name }))}
    />
  )
}
