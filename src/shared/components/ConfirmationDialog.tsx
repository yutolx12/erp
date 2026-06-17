"use client"
import React from 'react'

export default function ConfirmationDialog({ open, title, message, onConfirm, onCancel }: { open: boolean; title?: string; message?: string; onConfirm: () => void; onCancel: () => void }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded p-4 w-full max-w-md">
        <div className="font-semibold text-lg">{title || 'Confirm'}</div>
        <div className="mt-2">{message}</div>
        <div className="mt-4 flex gap-2 justify-end">
          <button onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
          <button onClick={onConfirm} className="px-3 py-1 bg-red-600 text-white rounded">Confirm</button>
        </div>
      </div>
    </div>
  )
}
