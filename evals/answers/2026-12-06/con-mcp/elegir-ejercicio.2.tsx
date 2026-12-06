import { useState } from 'react'
import { Select } from 'robur-ds'

type Exercise = { id: string; name: string }

type Props = {
  exercises: Exercise[]
  value?: string
  onChange?: (id: string) => void
}

export function SessionExerciseSelect({ exercises, value = '', onChange }: Props) {
  const [selected, setSelected] = useState(value)

  return (
    <Select
      label="Ejercicio de la sesión"
      placeholder="Elige un ejercicio"
      hint="Tienes 40 ejercicios guardados"
      options={exercises.map((e) => ({ value: e.id, label: e.name }))}
      value={selected}
      onChange={(e) => {
        setSelected(e.target.value)
        onChange?.(e.target.value)
      }}
    />
  )
}
