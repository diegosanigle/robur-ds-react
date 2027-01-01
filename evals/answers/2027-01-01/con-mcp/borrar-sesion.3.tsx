import { useState } from 'react'
import { ConfirmSheet } from '@robur-ds/react'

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
      onClose()
    } finally {
      setLoading(false)
    }
  }

  return (
    <ConfirmSheet
      open={open}
      title="¿Borrar esta sesión?"
      description="Se pierden sus ejercicios y sus cifras. No se puede recuperar."
      confirmLabel="Borrar sesión"
      loading={loading}
      onConfirm={handleConfirm}
      onCancel={onClose}
    />
  )
}
