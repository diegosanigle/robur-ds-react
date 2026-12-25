import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Input } from './Input'
import type { InputProps } from './Input'

const meta = {
  title: 'Componentes/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { label: 'Nombre del ejercicio', placeholder: 'Press de hombro' },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ConAyuda: Story = { args: { hint: 'Tal y como aparecerá en tu biblioteca.' } }

export const ConError: Story = { args: { error: 'Escribe un nombre para el ejercicio.' } }

export const Numerico: Story = { args: { label: 'Peso (kg)', numeric: true, placeholder: '0' } }

export const Disabled: Story = { args: { disabled: true } }

/** Comprueba que la etiqueta está asociada al campo y que se puede escribir en él. */
export const Interaccion: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Nombre del ejercicio')
    await userEvent.type(input, 'Sentadilla')
    await expect(input).toHaveValue('Sentadilla')
  },
}

/** Sin ratón: llega con Tab y se escribe con el teclado. */
export const Teclado: Story = {
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Nombre del ejercicio')
    await userEvent.tab()
    await expect(input).toHaveFocus()
    await userEvent.keyboard('Remo')
    await expect(input).toHaveValue('Remo')
  },
}

/** Un campo que se comprueba al salir de él. */
function AlSalir(props: InputProps) {
  const [error, setError] = useState('')
  return <Input {...props} error={error} onBlur={() => setError('Escribe un nombre para el ejercicio.')} />
}

/** El error que aparece después se anuncia: la zona que avisa ya estaba en la página, vacía. */
export const ErrorDespues: Story = {
  render: (args) => <AlSalir {...args} />,
  play: async ({ canvasElement }) => {
    const live = canvasElement.querySelector<HTMLElement>('[aria-live="polite"]')!
    await expect(live).toBeEmptyDOMElement()
    await userEvent.tab()
    await userEvent.tab()
    await expect(live).toHaveTextContent('Escribe un nombre para el ejercicio.')
    await expect(within(canvasElement).getByLabelText('Nombre del ejercicio')).toHaveAccessibleDescription('Escribe un nombre para el ejercicio.')
  },
}

const LARGO =
  'Nombre del ejercicio tal y como quieres verlo en la biblioteca y en el historial: Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente'

/** Un campo cuyo error se vacía al corregirlo, como hace un formulario. */
function Corregible(props: InputProps) {
  const [error, setError] = useState(props.error)
  return <Input {...props} error={error} onChange={() => setError('')} />
}

/** Textos largos, también sin espacios, a 320 px, un error que se vacía, una descripción puesta desde fuera y atributos vacíos o contradictorios. */
export const CasosLimite: Story = {
  args: { label: LARGO, error: LARGO, hint: 'Podrás cambiarlo después.', 'aria-describedby': 'nota', 'aria-invalid': false, id: '' },
  render: (args) => (
    <>
      <Corregible {...args} />
      <p id="nota" className="text-sm text-secondary">
        Solo lo ves tú.
      </p>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const field = canvas.getByLabelText(LARGO)
    const box = field.closest('.w-80')!
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)

    await expect(field).toBeInvalid()
    await expect(field).toHaveAccessibleDescription(`Solo lo ves tú. ${LARGO}`)

    await userEvent.tab()
    await expect(field).toHaveFocus()
    await expect(getComputedStyle(field).outlineStyle).toBe('none')

    await userEvent.type(field, 'Remo')
    await expect(field).toBeValid()
    await expect(canvas.getByText('Podrás cambiarlo después.')).toBeVisible()
    await expect(field).toHaveAccessibleDescription('Solo lo ves tú. Podrás cambiarlo después.')
  },
}

const onCambio = fn()

/** Un campo que solo acepta cifras: si la app no acepta lo escrito, el campo sigue diciendo lo que dicen los datos. */
export const CambioRechazado: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('')
    return (
      <Input
        {...args}
        value={value}
        onChange={(event) => {
          const next = event.target.value
          onCambio(next)
          if (/^\d*$/.test(next)) setValue(next)
        }}
      />
    )
  },
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByLabelText('Nombre del ejercicio')
    await userEvent.type(input, '1')
    await waitFor(() => expect(input).toHaveValue('1'))
    // La misma letra dos veces: cada intento se avisa.
    for (const times of [2, 3]) {
      await userEvent.type(input, 'a')
      await expect(onCambio).toHaveBeenCalledTimes(times)
      await expect(onCambio).toHaveBeenLastCalledWith('1a')
      await waitFor(() => expect(input).toHaveValue('1'))
    }
    await userEvent.type(input, '2')
    await waitFor(() => expect(input).toHaveValue('12'))
  },
}
