import { Select } from '@robur-ds/react'

type Exercise = { id: string; name: string }

type Props = {
  exercises: Exercise[]
  value: string
  onChange: (id: string) => void
  error?: string
}

export function SessionExerciseSelect({ exercises, value, onChange, error }: Props) {
  return (
    <Select
      label="Ejercicio de la sesión"
      placeholder="Elige un ejercicio"
      hint="Entre los ejercicios que tienes guardados"
      error={error}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      options={exercises.map((ex) => ({ value: ex.id, label: ex.name }))}
    />
  )
}
