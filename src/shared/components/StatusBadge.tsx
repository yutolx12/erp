"use client"
export default function StatusBadge({ status }: { status: string }) {
  const color = status === 'ACTIVE' || status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
  return <span className={`px-2 py-1 rounded text-xs ${color}`}>{status}</span>
}
