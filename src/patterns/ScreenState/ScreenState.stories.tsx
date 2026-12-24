import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import { Button } from '../../components/Button'
import { ScreenState } from './ScreenState'

const meta = {
  title: 'Patrones/ScreenState',
  component: ScreenState,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { state: 'loading' },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
} satisfies Meta<typeof ScreenState>

export default meta
type Story = StoryObj<typeof meta>

export const Loading: Story = {}

export const WithError: Story = { args: { state: 'error', onRetry: fn() } }

/** Comprueba que el error se anuncia y que Reintentar avisa. */
export const Interaccion: Story = {
  args: { state: 'error', message: 'No hay conexión. Vuelve a intentarlo cuando la tengas.', onRetry: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toHaveTextContent('No hay conexión')
    await userEvent.click(canvas.getByRole('button', { name: 'Reintentar' }))
    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
}

const LONG = 'Electroencefalografistasupercalifragilisticoespialidosootorrinolaringologicamente'
/** En un móvil estrecho, con una palabra más larga que la pantalla en cada texto. */
export const CasosLimite: Story = {
  args: { state: 'error', message: LONG, onRetry: fn() },
  decorators: [(Story) => <div data-testid="caja" className="w-80"><Story /></div>],
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByTestId('caja')
    await expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
  },
}

/** Al reintentar, el botón desaparece: el foco sigue en la pantalla mientras carga y cuando llegan los datos. */
export const Reintento: Story = {
  args: { state: 'error' },
  render: function Render(args) {
    const [step, setStep] = useState<'error' | 'loading' | 'ready'>('error')
    return (
      <section aria-label="Semana">
        {step === 'ready' ? (
          <Button onClick={() => {}}>Ver semana</Button>
        ) : (
          <ScreenState
            {...args}
            state={step}
            onRetry={() => {
              setStep('loading')
              setTimeout(() => setStep('ready'), 300)
            }}
          />
        )}
      </section>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const screen = canvas.getByRole('region', { name: 'Semana' })
    await userEvent.click(canvas.getByRole('button', { name: 'Reintentar' }))
    await waitFor(() => expect(canvas.getByRole('status')).toBeVisible())
    await waitFor(() => expect(screen.contains(document.activeElement)).toBe(true), { timeout: 200 })
    const next = await canvas.findByRole('button', { name: 'Ver semana' })
    await waitFor(() => expect(screen.contains(document.activeElement)).toBe(true))
    await userEvent.tab()
    await expect(next).toHaveFocus()
  },
}
