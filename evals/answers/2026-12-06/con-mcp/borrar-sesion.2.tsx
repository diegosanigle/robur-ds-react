import { useState } from 'react'
import { ConfirmSheet } from 'robur-ds'

export function DeleteSessionSheet({
  open,
  onDelete,
  onClose,
}: {
  open: boolean
  onDelete: () => Promise<void> | void
  onClose: () => void
}) {
  const [loading, setLoading] = useState(false)

  async function handleConfirm() {
    setLoading(true)
    try {
      await onDelete()
    } finally {
      setLoading(false)
    }
  }

  return (
    <ConfirmSheet
      open={open}
      title="¿Borrar esta sesión?"
      description="Se perderán sus ejercicios y sus cifras. No se puede recuperar."
      confirmLabel="Borrar sesión"
      onConfirm={handleConfirm}
      onCancel={onClose}
      loading={loading}
    />
  )
}
