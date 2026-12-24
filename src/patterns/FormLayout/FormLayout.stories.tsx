import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Input } from '../../components/Input'
import { FormLayout } from './FormLayout'

const meta = {
  title: 'Patrones/FormLayout',
  component: FormLayout,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    title: 'Nuevo ejercicio',
    submitLabel: 'Guardar ejercicio',
    cancelLabel: 'Cancelar',
    onSubmit: fn(),
    onCancel: fn(),
    children: (
      <>
        <Input label="Nombre" placeholder="Press de hombro" />
        <Input label="Series" numeric placeholder="0" />
        <Input label="Repeticiones" numeric placeholder="0" />
      </>
    ),
  },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
} satisfies Meta<typeof FormLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ConError: Story = {
  args: {
    children: (
      <>
        <Input label="Nombre" error="Escribe un nombre para el ejercicio." />
        <Input label="Series" numeric defaultValue="3" />
      </>
    ),
  },
}

/** Mientras se envía, ni el botón ni la tecla Intro envían otra vez, y los campos siguen disponibles. */
export const Enviando: Story = {
  args: { submitting: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const save = canvas.getByRole('button', { name: 'Guardar ejercicio' })
    await expect(save).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.getByLabelText('Nombre')).toBeEnabled()
    await userEvent.type(canvas.getByLabelText('Nombre'), 'Sentadilla{Enter}')
    await userEvent.click(save)
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

/** Comprueba que el formulario se envía con la tecla Intro desde un campo. */
export const Interaccion: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Nombre'), 'Sentadilla{Enter}')
    await expect(args.onSubmit).toHaveBeenCalledOnce()
  },
}

const LONG = 'Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente'
/** En un móvil estrecho, con una palabra más larga que la pantalla en cada texto. */
export const CasosLimite: Story = {
  args: { title: LONG, submitLabel: LONG },
  decorators: [(Story) => <div data-testid="caja" className="w-80"><Story /></div>],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const box = canvas.getByTestId('caja')
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
    // Una palabra corta no se parte por la mitad: «Cancelar» sigue en una línea.
    await expect(canvas.getByRole('button', { name: 'Cancelar' }).clientHeight).toBeLessThan(60)
  },
}

/** Cancelar avisa y no envía. */
export const Cancelar: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Nuevo ejercicio' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Cancelar' }))
    await expect(args.onCancel).toHaveBeenCalledOnce()
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

/** El foco sigue el orden en que se ve: los campos, la acción principal y cancelar. */
export const Teclado: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    for (const label of ['Nombre', 'Series', 'Repeticiones']) {
      await userEvent.tab()
      await expect(canvas.getByLabelText(label)).toHaveFocus()
    }
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Guardar ejercicio' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Cancelar' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onCancel).toHaveBeenCalledOnce()
  },
}
