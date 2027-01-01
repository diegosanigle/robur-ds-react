import { useState, type FormEvent } from "react";
import { Button, FormLayout, Input } from "@robur-ds/react";

type NewExercise = {
  name: string;
  sets: number;
  reps: number;
};

type NewExerciseFormProps = {
  /** Se llama con los datos del ejercicio cuando la persona guarda. */
  onSave: (exercise: NewExercise) => void;
  /** Se llama cuando la persona cancela y no se guarda nada. */
  onCancel: () => void;
};

export function NewExerciseForm({ onSave, onCancel }: NewExerciseFormProps) {
  const [name, setName] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const setsNumber = Number(sets);
  const repsNumber = Number(reps);

  const nameError =
    submitted && name.trim() === ""
      ? "Escribe un nombre para el ejercicio"
      : undefined;
  const setsError =
    submitted && !(Number.isInteger(setsNumber) && setsNumber > 0)
      ? "Escribe cuántas series haces, con un número entero"
      : undefined;
  const repsError =
    submitted && !(Number.isInteger(repsNumber) && repsNumber > 0)
      ? "Escribe cuántas repeticiones haces, con un número entero"
      : undefined;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (
      name.trim() === "" ||
      !(Number.isInteger(setsNumber) && setsNumber > 0) ||
      !(Number.isInteger(repsNumber) && repsNumber > 0)
    ) {
      return;
    }
    onSave({ name: name.trim(), sets: setsNumber, reps: repsNumber });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormLayout
        title="Nuevo ejercicio"
        actions={
          <>
            <Button type="submit" variant="primary" fullWidth>
              Guardar ejercicio
            </Button>
            <Button type="button" variant="text" fullWidth onClick={onCancel}>
              Cancelar
            </Button>
          </>
        }
      >
        <Input
          label="Nombre"
          value={name}
          error={nameError}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Series"
          numeric
          value={sets}
          error={setsError}
          onChange={(e) => setSets(e.target.value)}
        />
        <Input
          label="Repeticiones"
          numeric
          value={reps}
          error={repsError}
          onChange={(e) => setReps(e.target.value)}
        />
      </FormLayout>
    </form>
  );
}
