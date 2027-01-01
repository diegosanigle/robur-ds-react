import { useState } from 'react'
import { ConfirmSheet } from '@robur-ds/react'

interface DeleteSessionSheetProps {
  open: boolean
  onDelete: () => Promise<void> | void
  onClose: () => void
}

export function DeleteSessionSheet({ open, onDelete, onClose }: DeleteSessionSheetProps) {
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
      description="Se perderán los ejercicios y las cifras que registraste en ella."
      confirmLabel="Borrar sesión"
      loading={loading}
      onConfirm={handleConfirm}
      onCancel={onClose}
    />
  )
}
