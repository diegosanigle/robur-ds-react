import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Select } from './Select'
import type { SelectProps } from './Select'

const OPTIONS = [
  { value: 'press', label: 'Press de hombro' },
  { value: 'remo', label: 'Remo con mancuerna' },
  { value: 'sentadilla', label: 'Sentadilla goblet' },
]

const meta = {
  title: 'Componentes/Select',
  component: Select,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { label: 'Ejercicio', options: OPTIONS, placeholder: 'Elige un ejercicio' },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithHint: Story = { args: { hint: 'Solo aparecen los de la biblioteca.' } }

export const WithError: Story = { args: { error: 'Elige un ejercicio.' } }

export const Disabled: Story = { args: { disabled: true } }

/** Comprueba que el campo se nombra por su etiqueta y que cambia al elegir. */
export const Interaccion: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const select = canvas.getByRole('combobox', { name: 'Ejercicio' })
    await userEvent.selectOptions(select, 'remo')
    await expect(select).toHaveValue('remo')
  },
}

/** Sin ratón: llega con Tab. Las opciones las abre la lista del sistema operativo. */
export const Teclado: Story = {
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', { name: 'Ejercicio' })
    await userEvent.tab()
    await expect(select).toHaveFocus()
    await userEvent.selectOptions(select, 'remo')
    await expect(select).toHaveValue('remo')
  },
}

/** Un campo que se comprueba al salir de él. */
function AlSalir(props: SelectProps) {
  const [error, setError] = useState('')
  return <Select {...props} error={error} onBlur={() => setError('Elige un ejercicio.')} />
}

/** El error que aparece después se anuncia: la zona que avisa ya estaba en la página, vacía. */
export const ErrorDespues: Story = {
  render: (args) => <AlSalir {...args} />,
  play: async ({ canvasElement }) => {
    const live = canvasElement.querySelector<HTMLElement>('[aria-live="polite"]')!
    await expect(live).toBeEmptyDOMElement()
    await userEvent.tab()
    await userEvent.tab()
    await expect(live).toHaveTextContent('Elige un ejercicio.')
    await expect(within(canvasElement).getByRole('combobox', { name: 'Ejercicio' })).toHaveAccessibleDescription('Elige un ejercicio.')
  },
}

const LARGO =
  'Nombre del ejercicio tal y como quieres verlo en la biblioteca y en el historial: Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente'

/** Un campo cuyo error se vacía al corregirlo, como hace un formulario. */
function Corregible(props: SelectProps) {
  const [error, setError] = useState(props.error)
  return <Select {...props} error={error} onChange={() => setError('')} />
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

    await userEvent.selectOptions(field, 'remo')
    await expect(field).toBeValid()
    await expect(canvas.getByText('Podrás cambiarlo después.')).toBeVisible()
    await expect(field).toHaveAccessibleDescription('Solo lo ves tú. Podrás cambiarlo después.')
  },
}

const onCambio = fn()

/** Si la app no acepta la opción, el campo sigue diciendo lo que dicen los datos. */
export const CambioRechazado: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('press')
    return (
      <Select
        {...args}
        value={value}
        onChange={(event) => {
          const next = event.target.value
          onCambio(next)
          if (next !== 'sentadilla') setValue(next)
        }}
      />
    )
  },
  play: async ({ canvasElement }) => {
    const select = within(canvasElement).getByRole('combobox', { name: 'Ejercicio' })
    // La misma opción dos veces: cada intento se avisa.
    for (const times of [1, 2]) {
      await userEvent.selectOptions(select, 'sentadilla')
      await expect(onCambio).toHaveBeenCalledTimes(times)
      await expect(onCambio).toHaveBeenLastCalledWith('sentadilla')
      await waitFor(() => expect(select).toHaveValue('press'))
    }
    await userEvent.selectOptions(select, 'remo')
    await waitFor(() => expect(select).toHaveValue('remo'))
  },
}
