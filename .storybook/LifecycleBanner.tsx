// Aviso encima de las stories de una pieza obsoleta, hecho con piezas del sistema.
import { Card } from '../src/components/Card'
import lifecycle from '../src/data/lifecycle.json'

type Entry = { name: string; status: string; replacement: string | null; removeIn: string | null }
const entries = lifecycle as Record<string, Entry>

export function LifecycleBanner({ storyId }: { storyId: string }) {
  const entry = entries[storyId.split('--')[0]]
  if (entry?.status !== 'deprecated') return null
  return (
    <div className="mb-4">
      <Card>
        <p className="text-title text-primary">Obsoleto</p>
        <p className="text-body text-secondary">
          {entry.replacement ? `Usa ${entry.replacement} en su lugar. ` : ''}Desaparece en la {entry.removeIn}.
        </p>
      </Card>
    </div>
  )
}
