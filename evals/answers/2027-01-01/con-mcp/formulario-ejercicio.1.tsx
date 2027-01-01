import { useState } from 'react'
import type { FormEvent } from 'react'
import { FormLayout, Input } from '@robur-ds/react'

type NewExerciseFormProps = {
  onSave: (exercise: { name: string; sets: number; reps: number }) => void | Promise<void>
  onCancel: () => void
}

export function NewExerciseForm({ onSave, onCancel }: NewExerciseFormProps) {
  const [name, setName] = useState('')
  const [sets, setSets] = useState('')
  const [reps, setReps] = useState('')
  const [errors, setErrors] = useState<{ name?: string; sets?: string; reps?: string }>({})
  const [submitting, setSubmitting] = useState(false)

  const parse = (value: string) => Number(value.replace(',', '.'))

  const handleSubmit = async (event?: FormEvent) => {
    event?.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Escribe un nombre para el ejercicio'
    const setsNumber = parse(sets)
    if (!sets.trim() || !Number.isInteger(setsNumber) || setsNumber < 1) {
      next.sets = 'Escribe cuántas series, con un número entero'
    }
    const repsNumber = parse(reps)
    if (!reps.trim() || !Number.isInteger(repsNumber) || repsNumber < 1) {
      next.reps = 'Escribe cuántas repeticiones, con un número entero'
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    try {
      await onSave({ name: name.trim(), sets: setsNumber, reps: repsNumber })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <FormLayout
      title="Nuevo ejercicio"
      submitLabel="Guardar ejercicio"
      onSubmit={handleSubmit}
      cancelLabel="Cancelar"
      onCancel={onCancel}
      submitting={submitting}
    >
      <Input
        label="Nombre del ejercicio"
        placeholder="Sentadilla"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <Input
        label="Series"
        numeric
        inputMode="numeric"
        placeholder="4"
        value={sets}
        onChange={(e) => setSets(e.target.value)}
        error={errors.sets}
      />
      <Input
        label="Repeticiones"
        numeric
        inputMode="numeric"
        placeholder="10"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
        error={errors.reps}
      />
    </FormLayout>
  )
}
