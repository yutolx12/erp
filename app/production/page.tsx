"use client"

import { useEffect, useState } from 'react'
import Sidebar from '../../src/shared/components/Sidebar'
import TopNav from '../../src/shared/components/TopNav'
import { useAuthGuard } from '../../src/shared/hooks/useAuthGuard'
import { authFetch } from '../../src/shared/lib/auth'

export default function ProductionPage() {
  const { user, loading } = useAuthGuard()
  const [error, setError] = useState('')
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    async function loadOrders() {
      const res = await authFetch('/api/v1/production')
      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: 'Unable to load production orders' }))
        setError(body.message || 'Unable to load production orders')
        return
      }
      const body = await res.json()
      setOrders(body.data || [])
    }
    loadOrders()
  }, [])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-900">Loading...</div>
  }

  return (
    <div className="flex text-slate-900">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-slate-100">
        <TopNav title="Production" userName={user?.fullName} userRole={(user?.roles || []).join(', ')} />
        <main className="p-6">
          {error ? <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <h1 className="mb-4 text-xl font-semibold text-slate-900">Production Orders</h1>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="rounded border border-slate-200 bg-slate-50 p-4 text-slate-900 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold">{order.orderNumber}</h2>
                    <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">{order.status}</span>
                  </div>
                  <p className="text-sm text-slate-600">Product: {order.product?.name || '—'}</p>
                  <p className="text-sm text-slate-600">Target quantity: {order.quantityTarget}</p>
                  <p className="text-sm text-slate-600">Due date: {order.dueDate ? new Date(order.dueDate).toLocaleDateString() : '—'}</p>
                </div>
              ))}
              {orders.length === 0 ? (
                <div className="rounded border border-slate-200 bg-slate-50 p-6 text-center text-slate-500">No production orders found.</div>
              ) : null}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
