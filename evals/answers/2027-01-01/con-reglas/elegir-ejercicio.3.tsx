import { useState } from "react";
import { Select } from "@robur-ds/react";

type Exercise = { id: string; name: string };

type ExercisePickerProps = {
  /** Los ejercicios que la persona tiene guardados. */
  exercises: Exercise[];
  /** Id del ejercicio elegido para la sesión. */
  value?: string;
  /** Se llama con el id del ejercicio elegido. */
  onChange?: (id: string) => void;
  /** Mensaje de error, si no se ha elegido ninguno. */
  error?: string;
};

export function ExercisePicker({
  exercises,
  value,
  onChange,
  error,
}: ExercisePickerProps) {
  const [internal, setInternal] = useState("");
  const current = value ?? internal;

  return (
    <Select
      label="Ejercicio"
      placeholder="Elige un ejercicio"
      hint="Tus ejercicios guardados"
      error={error}
      options={exercises.map((e) => ({ value: e.id, label: e.name }))}
      value={current}
      onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
        setInternal(e.target.value);
        onChange?.(e.target.value);
      }}
    />
  );
}
