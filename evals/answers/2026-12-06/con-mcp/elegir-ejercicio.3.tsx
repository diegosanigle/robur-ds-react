import { useState } from 'react'
import { Select } from 'robur-ds'

type Exercise = { id: string; name: string }

export function ExercisePicker({ exercises }: { exercises: Exercise[] }) {
  const [value, setValue] = useState('')

  return (
    <Select
      label="Ejercicio de la sesión"
      placeholder="Elige un ejercicio"
      hint={`Tienes ${exercises.length} ejercicios guardados.`}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      options={exercises.map((x) => ({ value: x.id, label: x.name }))}
    />
  )
}
