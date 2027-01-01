import { Button, ListRow, StatCard } from '@robur-ds/react';

export interface Exercise {
  /** Identificador único del ejercicio. */
  id: string;
  /** Nombre del ejercicio. */
  name: string;
  /** Número de series. */
  series: number;
}

export interface ExerciseListProps {
  /** Ejercicios que se muestran en la lista. */
  exercises: Exercise[];
  /** Volumen total en kg. */
  totalVolume: number;
  /** Se llama con el ejercicio cuando se pulsa Editar. */
  onEdit: (exercise: Exercise) => void;
}

const formatNumber = new Intl.NumberFormat('es-ES', { useGrouping: 'always' });

export function ExerciseList({ exercises, totalVolume, onEdit }: ExerciseListProps) {
  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col">
        {exercises.map((exercise) => (
          <ListRow
            key={exercise.id}
            title={exercise.name}
            detail={`${exercise.series} series`}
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
      <StatCard
        label="Volumen total"
        value={formatNumber.format(totalVolume)}
        unit="kg"
      />
    </div>
  );
}
