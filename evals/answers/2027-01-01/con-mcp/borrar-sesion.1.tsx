import { useState } from 'react'
import { ConfirmSheet } from '@robur-ds/react'

export function DeleteSessionSheet({ onDelete }: { onDelete: () => Promise<void> }) {
  const [open, setOpen] = useState(true)
  const [loading, setLoading] = useState(false)

  const handleConfirm = async () => {
    setLoading(true)
    try {
      await onDelete()
      setOpen(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ConfirmSheet
      open={open}
      title="¿Borrar esta sesión?"
      description="Se perderán sus ejercicios y cifras. No se puede recuperar."
      confirmLabel="Borrar sesión"
      loading={loading}
      onConfirm={handleConfirm}
      onCancel={() => setOpen(false)}
    />
  )
}
