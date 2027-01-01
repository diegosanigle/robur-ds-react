import { Button, ListRow, StatCard } from "@robur-ds/react";

export interface Exercise {
  /** Identificador único del ejercicio */
  id: string;
  /** Nombre del ejercicio */
  name: string;
  /** Número de series */
  sets: number;
}

export interface ExerciseListProps {
  /** Ejercicios que se muestran en la lista */
  exercises: Exercise[];
  /** Volumen total en kg */
  totalVolume: number;
  /** Se llama con el ejercicio elegido al pulsar Editar */
  onEdit: (exercise: Exercise) => void;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("es-ES", {
    useGrouping: "always",
  } as Intl.NumberFormatOptions).format(value);

export function ExerciseList({ exercises, totalVolume, onEdit }: ExerciseListProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col">
        {exercises.map((exercise) => (
          <ListRow
            key={exercise.id}
            title={exercise.name}
            detail={`${exercise.sets} ${exercise.sets === 1 ? "serie" : "series"}`}
          >
            <Button variant="text" onClick={() => onEdit(exercise)}>
              Editar
            </Button>
          </ListRow>
        ))}
      </div>
      <StatCard label="Volumen total" value={formatNumber(totalVolume)} unit="kg" />
    </div>
  );
}
