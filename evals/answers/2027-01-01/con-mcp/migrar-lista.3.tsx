import { Button, ListRow, StatCard } from '@robur-ds/react'

export interface Exercise {
  id: string
  name: string
  sets: number
}

export interface ExerciseListProps {
  exercises: Exercise[]
  totalVolume: number
  onEdit: (exercise: Exercise) => void
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(value)

export function ExerciseList({ exercises, totalVolume, onEdit }: ExerciseListProps) {
  return (
    <>
      <ul>
        {exercises.map((exercise) => (
          <ListRow
            key={exercise.id}
            title={exercise.name}
            detail={`${exercise.sets} ${exercise.sets === 1 ? 'serie' : 'series'}`}
          >
            <Button
              variant="text"
              aria-label={`Editar ${exercise.name}`}
              onClick={() => onEdit(exercise)}
            >
              Editar
            </Button>
          </ListRow>
        ))}
      </ul>
      <StatCard label="Volumen total" value={formatNumber(totalVolume)} unit="kg" />
    </>
  )
}
