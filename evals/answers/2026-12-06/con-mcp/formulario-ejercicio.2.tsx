import { useState, type FormEvent } from 'react'
import { FormLayout, Input } from 'robur-ds'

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

  const isPositiveInt = (value: string) => /^\d+$/.test(value) && Number(value) > 0

  async function handleSubmit(event?: FormEvent) {
    event?.preventDefault()
    const next: typeof errors = {}
    if (!name.trim()) next.name = 'Escribe un nombre para el ejercicio'
    if (!isPositiveInt(sets)) next.sets = 'Escribe las series con un número entero, como 3'
    if (!isPositiveInt(reps)) next.reps = 'Escribe las repeticiones con un número entero, como 12'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    try {
      await onSave({ name: name.trim(), sets: Number(sets), reps: Number(reps) })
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
        label="Nombre"
        placeholder="Sentadilla goblet"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <Input
        label="Series"
        numeric
        value={sets}
        onChange={(e) => setSets(e.target.value)}
        error={errors.sets}
      />
      <Input
        label="Repeticiones"
        numeric
        value={reps}
        onChange={(e) => setReps(e.target.value)}
        error={errors.reps}
      />
    </FormLayout>
  )
}
