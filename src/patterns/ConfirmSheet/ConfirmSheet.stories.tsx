import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../../components/Button'
import { ConfirmSheet } from './ConfirmSheet'

const meta = {
  title: 'Patrones/ConfirmSheet',
  component: ConfirmSheet,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    open: true,
    title: '¿Borrar esta sesión?',
    description: 'Se borran también sus ejercicios y deja de contar en el heatmap.',
    confirmLabel: 'Borrar sesión',
    onConfirm: fn(),
    onCancel: fn(),
  },
} satisfies Meta<typeof ConfirmSheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Mientras se confirma, la hoja no se cierra: ni con Cancelar, ni con Cerrar, ni con Escape. */
export const Loading: Story = {
  args: { loading: true },
  play: async ({ canvasElement, args }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole<HTMLDialogElement>('dialog', { name: '¿Borrar esta sesión?' })
    const confirm = within(dialog).getByRole('button', { name: 'Borrar sesión' })
    await expect(confirm).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(confirm)
    await expect(args.onConfirm).not.toHaveBeenCalled()
    await expect(within(dialog).getByRole('button', { name: 'Cancelar' })).toBeDisabled()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cerrar' }))
    // Lo que lanza el navegador con Escape: primero `cancel` y, si nadie lo impide, `close`.
    await expect(dialog.dispatchEvent(new Event('cancel', { cancelable: true }))).toBe(false)
    dialog.close()
    await new Promise((done) => setTimeout(done, 100))
    await expect(dialog).toBeVisible()
    await expect(args.onCancel).not.toHaveBeenCalled()
  },
}

/** Comprueba que confirmar y cancelar llaman cada uno a lo suyo. */
export const Interaccion: Story = {
  play: async ({ canvasElement, args }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole('dialog', { name: '¿Borrar esta sesión?' })
    // Ninguna de las dos lleva fondo; la de borrar va en el color de peligro. Las dos miden lo mismo.
    const danger = within(dialog).getByRole('button', { name: 'Borrar sesión' })
    const secondary = within(dialog).getByRole('button', { name: 'Cancelar' })
    for (const button of [danger, secondary]) await expect(getComputedStyle(button).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    await expect(getComputedStyle(danger).color).not.toBe(getComputedStyle(secondary).color)
    await expect(danger.offsetWidth).toBe(secondary.offsetWidth)
    await expect(danger.getBoundingClientRect().top).toBeLessThan(secondary.getBoundingClientRect().top)
    await userEvent.click(danger)
    await expect(args.onConfirm).toHaveBeenCalledOnce()
    await userEvent.click(secondary)
    await expect(args.onCancel).toHaveBeenCalledOnce()
  },
}

/** Se abre desde un botón y, al cancelar, el foco vuelve a él. Es el ejemplo de la documentación. */
export const ConBoton: Story = {
  tags: ['example'],
  args: { open: false },
  render: function Render(args) {
    const [open, setOpen] = useState(false)
    return (
      <div className="p-5">
        <Button variant="danger" onClick={() => setOpen(true)}>
          Borrar sesión
        </Button>
        <ConfirmSheet {...args} open={open} onConfirm={() => setOpen(false)} onCancel={() => setOpen(false)} />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: 'Borrar sesión' })
    await userEvent.click(trigger)
    const dialog = canvas.getByRole('dialog', { name: '¿Borrar esta sesión?' })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancelar' }))
    await waitFor(() => expect(dialog).not.toBeVisible())
    await expect(trigger).toHaveFocus()
  },
}

const LONG = 'Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente'
/** Con una palabra más larga que la pantalla en cada texto. */
export const CasosLimite: Story = {
  args: { title: LONG, description: LONG, confirmLabel: LONG },
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement).findByRole('dialog')
    await expect(dialog.scrollWidth).toBeLessThanOrEqual(dialog.clientWidth)
    // Una palabra corta no se parte por la mitad: «Cancelar» sigue en una línea.
    await expect(within(dialog).getByRole('button', { name: 'Cancelar' }).clientHeight).toBeLessThan(60)
  },
}

/** Al borrar una fila, el botón que abrió la hoja desaparece con ella: el foco se queda en la lista. */
export const BorrarFila: Story = {
  args: { open: false },
  render: function Render(args) {
    const [rows, setRows] = useState(['Empuje', 'Tirón'])
    const [target, setTarget] = useState<string>()
    return (
      <>
        <ul className="flex flex-col gap-2 p-5">
          {rows.map((row) => (
            <li key={row}>
              <Button variant="text" onClick={() => setTarget(row)}>{`Quitar ${row}`}</Button>
            </li>
          ))}
        </ul>
        <ConfirmSheet
          {...args}
          open={target !== undefined}
          onConfirm={() => {
            setRows(rows.filter((row) => row !== target))
            setTarget(undefined)
          }}
          onCancel={() => setTarget(undefined)}
        />
      </>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Quitar Tirón' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Borrar sesión' }))
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Quitar Tirón' })).toBeNull())
    await waitFor(() => expect(canvas.getByRole('list')).toHaveFocus())
    // Al cambiar de ventana el navegador también lanza blur: el foco sigue siendo suyo.
    canvas.getByRole('list').dispatchEvent(new FocusEvent('blur'))
    await expect(canvas.getByRole('list')).toHaveFocus()
    // Y desde ahí se sigue con el teclado.
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Quitar Empuje' })).toHaveFocus()
  },
}

/** Cerrar la hoja de cualquier forma equivale a cancelar: con el botón Cerrar y con Escape. */
export const CerrarCancela: Story = {
  play: async ({ canvasElement, args }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole<HTMLDialogElement>('dialog', { name: '¿Borrar esta sesión?' })
    await expect(within(dialog).getByText('Se borran también sus ejercicios y deja de contar en el heatmap.')).toBeVisible()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cerrar' }))
    await expect(args.onCancel).toHaveBeenCalledTimes(1)
    // Lo que lanza el navegador con Escape.
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    await expect(args.onCancel).toHaveBeenCalledTimes(2)
    // Y tocando fuera: el toque le llega al propio <dialog>.
    await userEvent.click(dialog)
    await expect(args.onCancel).toHaveBeenCalledTimes(3)
  },
}
