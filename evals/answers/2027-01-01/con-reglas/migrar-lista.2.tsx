import { Button, ListRow, StatCard } from '@robur-ds/react';

export interface Exercise {
  id: string;
  name: string;
  series: number;
}

export interface ExerciseListProps {
  /** Ejercicios que se muestran, en orden. */
  exercises: Exercise[];
  /** Volumen total en kg. */
  totalVolume: number;
  /** Se llama con el ejercicio cuya fila se quiere editar. */
  onEdit: (exercise: Exercise) => void;
}

const formatNumber = new Intl.NumberFormat('es-ES', {
  useGrouping: 'always',
} as Intl.NumberFormatOptions);

export function ExerciseList({ exercises, totalVolume, onEdit }: ExerciseListProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col">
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
      </div>
      <StatCard
        label="Volumen total"
        value={formatNumber.format(totalVolume)}
        unit="kg"
      />
    </div>
  );
}
