import { Chip } from "@robur-ds/react";

export type TipoDia = "empuje" | "tiron" | "pierna";

const TIPOS: { value: TipoDia; label: string }[] = [
  { value: "empuje", label: "Empuje" },
  { value: "tiron", label: "Tirón" },
  { value: "pierna", label: "Pierna" },
];

type TipoDiaSelectorProps = {
  // Tipo de día elegido; null si aún no se ha elegido ninguno.
  value: TipoDia | null;
  // Se llama con el tipo de día que la persona elige.
  onChange: (value: TipoDia) => void;
};

export function TipoDiaSelector({ value, onChange }: TipoDiaSelectorProps) {
  return (
    <div role="group" aria-label="Tipo de día" className="flex flex-wrap gap-2">
      {TIPOS.map((tipo) => (
        <Chip
          key={tipo.value}
          selected={value === tipo.value}
          onClick={() => onChange(tipo.value)}
        >
          {tipo.label}
        </Chip>
      ))}
    </div>
  );
}
