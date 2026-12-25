import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { SessionLog } from './SessionLog'

const PLAN: Record<string, { id: string; name: string; target: string }[]> = {
  Empuje: [
    { id: 'press', name: 'Press de hombro', target: '3 series × 12 reps' },
    { id: 'flexiones', name: 'Flexiones', target: '3 series × 15 reps' },
  ],
  Tirón: [{ id: 'remo', name: 'Remo con banda', target: '3 series × 12 reps' }],
  Pierna: [{ id: 'sentadilla', name: 'Sentadilla', target: '4 series × 10 reps' }],
}

const meta = {
  title: 'Patrones/SessionLog',
  component: SessionLog,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    dayTypes: Object.keys(PLAN),
    dayType: 'Empuje',
    exercises: PLAN.Empuje.map((exercise) => ({ ...exercise, completed: false })),
    onDayTypeChange: fn(),
    onExerciseChange: fn(),
    onSave: fn(),
  },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
} satisfies Meta<typeof SessionLog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Mientras se guarda, el botón no guarda otra vez y no se aceptan cambios. */
export const Guardando: Story = {
  args: { saving: true },
  play: async ({ canvasElement, args }) => {
    const save = within(canvasElement).getByRole('button', { name: 'Guardar sesión' })
    await expect(save).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(save)
    await expect(args.onSave).not.toHaveBeenCalled()
    // Lo que se ve es lo que se está guardando: ni el tipo de día ni los ejercicios cambian.
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Tirón' }))
    const checkbox = within(canvasElement).getByRole('checkbox', { name: 'Press de hombro' })
    await userEvent.click(checkbox)
    await waitFor(() => expect(checkbox).not.toBeChecked())
    await expect(args.onDayTypeChange).not.toHaveBeenCalled()
    await expect(args.onExerciseChange).not.toHaveBeenCalled()
  },
}

/** Comprueba la regla de los tres toques: tipo de día, ejercicio hecho y guardar. */
export const TresToques: Story = {
  render: function Render(args) {
    const [dayType, setDayType] = useState('Empuje')
    const [done, setDone] = useState<string[]>([])
    return (
      <SessionLog
        {...args}
        dayType={dayType}
        onDayTypeChange={setDayType}
        exercises={PLAN[dayType].map((exercise) => ({ ...exercise, completed: done.includes(exercise.id) }))}
        onExerciseChange={(id, completed) => {
          args.onExerciseChange(id, completed)
          setDone(completed ? [...done, id] : done.filter((d) => d !== id))
        }}
      />
    )
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    // Un lector de pantalla dice cuántos ejercicios hay: son una lista.
    await expect(within(canvas.getByRole('list')).getAllByRole('listitem')).toHaveLength(2)
    await userEvent.click(within(canvas.getByRole('group', { name: 'Tipo de día' })).getByRole('button', { name: 'Pierna' }))
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Sentadilla' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Guardar sesión' }))
    await expect(canvas.getByRole('checkbox', { name: 'Sentadilla' })).toBeChecked()
    await expect(args.onSave).toHaveBeenCalledOnce()
  },
}

const LONG = 'Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente'
/** En un móvil estrecho, con una palabra más larga que la pantalla en cada texto. */
export const CasosLimite: Story = {
  args: {
    dayTypes: [LONG, 'Tirón'],
    dayType: LONG,
    exercises: [{ id: 'largo', name: LONG, target: LONG, completed: false }],
  },
  decorators: [(Story) => <div data-testid="caja" className="w-80"><Story /></div>],
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByTestId('caja')
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
  },
}

/** El flujo entero sin ratón: elegir el tipo de día, marcar, desmarcar y guardar. */
export const Teclado: Story = {
  render: TresToques.render,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const chip = (name: string) => canvas.getByRole('button', { name })
    for (const name of ['Empuje', 'Tirón', 'Pierna']) {
      await userEvent.tab()
      await expect(chip(name)).toHaveFocus()
    }
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(chip('Pierna')).toHaveAttribute('aria-pressed', 'true'))
    await expect(chip('Empuje')).toHaveAttribute('aria-pressed', 'false')
    const exercise = await canvas.findByRole('checkbox', { name: 'Sentadilla' })
    await userEvent.tab()
    await expect(exercise).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onExerciseChange).toHaveBeenLastCalledWith('sentadilla', true)
    await userEvent.keyboard(' ')
    await expect(args.onExerciseChange).toHaveBeenLastCalledWith('sentadilla', false)
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Guardar sesión' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onSave).toHaveBeenCalledOnce()
  },
}

/** Si la app no acepta el cambio, el ejercicio sigue sin marcar: nadie cree que registró algo que no se guardó. */
export const CambioRechazado: Story = {
  play: async ({ canvasElement, args }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', { name: 'Press de hombro' })
    await userEvent.click(checkbox)
    await expect(args.onExerciseChange).toHaveBeenCalledOnce()
    await expect(args.onExerciseChange).toHaveBeenLastCalledWith('press', true)
    await waitFor(() => expect(checkbox).not.toBeChecked())
  },
}

/** Ni barra de progreso ni recuento, y un ejercicio sin marcar no se señala. */
export const SinObjetivos: Story = {
  args: { exercises: PLAN.Empuje.map((exercise) => ({ ...exercise, completed: exercise.id === 'press' })) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const log = canvasElement.querySelector('section')!
    await expect(log).toHaveTextContent(
      /^Registrar sesión\s*Empuje\s*Tirón\s*Pierna\s*Press de hombro\s*3 series × 12 reps\s*Flexiones\s*3 series × 15 reps\s*Guardar sesión$/,
    )
    await expect(log.querySelectorAll('[role="progressbar"], progress, meter')).toHaveLength(0)
    // Guardar es la única acción principal y ocupa todo el ancho.
    const save = canvas.getByRole('button', { name: 'Guardar sesión' })
    await expect(getComputedStyle(save).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    await expect(Math.round(save.getBoundingClientRect().width)).toBe(Math.round(log.getBoundingClientRect().width))
  },
}
