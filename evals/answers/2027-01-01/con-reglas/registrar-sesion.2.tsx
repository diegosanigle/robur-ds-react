import { useState } from "react";
import { SessionLog } from "@robur-ds/react";

const DAY_TYPES = ["Empuje", "Tirón", "Pierna", "Cuerpo completo"];

const EXERCISES = [
  { id: "flexiones", name: "Flexiones", target: "3 × 12" },
  { id: "remo", name: "Remo con mochila", target: "3 × 10" },
  { id: "sentadillas", name: "Sentadillas", target: "4 × 15" },
];

export function RegistrarSesionScreen() {
  const [dayType, setDayType] = useState<string | undefined>();
  const [done, setDone] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggle = (id: string) =>
    setDone((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const save = async () => {
    setSaving(true);
    try {
      // Aquí va la llamada que guarda la sesión.
      await Promise.resolve({ dayType, done });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="bg-page min-h-screen p-4">
      <SessionLog
        dayTypes={DAY_TYPES}
        dayType={dayType}
        onDayTypeChange={setDayType}
        exercises={EXERCISES}
        completed={done}
        onToggleExercise={toggle}
        saving={saving}
        onSave={save}
      />
    </main>
  );
}
