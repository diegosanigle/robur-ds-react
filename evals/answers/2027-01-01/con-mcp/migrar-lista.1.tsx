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

const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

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
            <Button variant="text" onClick={() => onEdit(exercise)}>
              Editar
            </Button>
          </ListRow>
        ))}
      </ul>
      <StatCard label="Volumen total" value={formatNumber(totalVolume)} unit="kg" />
    </>
  )
}
