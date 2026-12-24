import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Icon } from '../Icon'
import { Button } from './Button'
import type { ButtonProps } from './Button'

const meta = {
  title: 'Componentes/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { children: 'Guardar sesión', onClick: fn() },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Secondary: Story = { args: { variant: 'secondary', children: 'Cancelar' } }

export const Danger: Story = { args: { variant: 'danger', children: 'Borrar sesión' } }

export const Text: Story = { args: { variant: 'text', children: 'Añadir ejercicio' } }

/** Un botón deshabilitado no lanza su acción. */
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button')
    await expect(button).toBeDisabled()
    button.click()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

/** Mientras carga, el botón conserva su texto: sirve igual para guardar que para borrar. */
export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Guardar sesión' })
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(button).toHaveAttribute('aria-disabled', 'true')
  },
}

/** Junto a un botón de varias líneas, el corto no se estira en alto ni parte su palabra. */
export const EnFila: Story = {
  args: { variant: 'secondary', children: 'Cancelar' },
  render: (args) => (
    <div className="flex w-80 gap-3">
      <Button variant="danger">Borrar la sesión y todos sus ejercicios</Button>
      <Button {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const [long, short] = within(canvasElement).getAllByRole('button')
    await expect(short.offsetHeight).toBeLessThan(long.offsetHeight)
  },
}

/** Un icono delante del texto, con su hueco. */
export const ConIcono: Story = {
  args: {
    children: (
      <>
        <Icon name="check" />
        Guardar sesión
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByRole('button', { name: 'Guardar sesión' }).firstElementChild!
    await expect(getComputedStyle(label).display).toContain('flex')
    await expect(getComputedStyle(label).columnGap).toBe('8px')
  },
}

export const FullWidth: Story = {
  args: { fullWidth: true },
  parameters: { layout: 'padded' },
}

/** Comprueba que un clic llama a `onClick`. */
export const Interaccion: Story = {
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Guardar sesión' })
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

/** Sin ratón: llega con Tab y Enter o Espacio lanzan la acción. */
export const Teclado: Story = {
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Guardar sesión' })
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(args.onClick).toHaveBeenCalledTimes(2)
  },
}

const submit = fn()

/** Un formulario que se queda guardando: el botón pasa a `loading` en el propio clic, antes del envío. */
function SavingForm(props: ButtonProps) {
  const [saving, setSaving] = useState(false)
  return (
    <form
      className="flex w-80 flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <input aria-label="Nota" className="w-full rounded-md border border-control p-3.5" />
      <Button
        {...props}
        type="submit"
        loading={saving}
        onClick={(event) => {
          props.onClick?.(event)
          setSaving(true)
        }}
      />
    </form>
  )
}

/** Texto largo, también sin espacios, a 320 px. Al cargar, el formulario se envía una vez y el botón no pierde el foco. */
export const CasosLimite: Story = {
  args: {
    children:
      'Guardar la sesión de hoy y copiarla en Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente',
  },
  render: (args) => <SavingForm {...args} />,
  play: async ({ canvasElement, args }) => {
    submit.mockClear()
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button')
    await expect(button.scrollWidth).toBeLessThanOrEqual(button.clientWidth)
    await expect(button.getBoundingClientRect().width).toBeLessThanOrEqual(320)

    button.focus()
    await userEvent.keyboard('{Enter}')
    // Con `disabled` en lugar de `aria-disabled`, un clic real no enviaría el formulario. Aquí no se
    // ve, porque los eventos son simulados: si cambias cómo se bloquea, pruébalo a mano.
    await expect(submit).toHaveBeenCalledOnce()
    await expect(button).toHaveAttribute('aria-busy', 'true')
    // Si el botón se deshabilita, el navegador le quita el foco al volver a pintar: hay que esperar.
    await new Promise((done) => setTimeout(done, 100))
    await expect(button).toHaveFocus()

    await userEvent.dblClick(button)
    await userEvent.keyboard('{Enter}')
    await userEvent.type(canvas.getByLabelText('Nota'), 'Bien{Enter}')
    await expect(args.onClick).toHaveBeenCalledOnce()
    await expect(submit).toHaveBeenCalledOnce()
  },
}
