"use client"

import { useEffect, useState } from 'react'
import Sidebar from '../../src/shared/components/Sidebar'
import TopNav from '../../src/shared/components/TopNav'
import { useAuthGuard } from '../../src/shared/hooks/useAuthGuard'
import { authFetch } from '../../src/shared/lib/auth'

export default function ProductsPage() {
  const { user, loading } = useAuthGuard()
  const [error, setError] = useState('')
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    async function loadProducts() {
      const res = await authFetch('/api/v1/products')
      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: 'Unable to load products' }))
        setError(body.message || 'Unable to load products')
        return
      }
      const body = await res.json()
      setProducts(body.data || [])
    }
    loadProducts()
  }, [])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-900">Loading...</div>
  }

  return (
    <div className="flex text-slate-900">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-slate-100">
        <TopNav title="Products" userName={user?.fullName} userRole={(user?.roles || []).join(', ')} />
        <main className="p-6">
          {error ? <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <h1 className="mb-4 text-xl font-semibold text-slate-900">Products</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <div key={product.id} className="rounded border border-slate-200 bg-slate-50 p-4 text-slate-900 shadow-sm">
                  <h2 className="text-lg font-semibold">{product.name}</h2>
                  <p className="text-sm text-slate-600">Code: {product.code}</p>
                  <p className="text-sm text-slate-600">Category: {product.category || '—'}</p>
                  <p className="text-sm text-slate-600">Stock: {product.stock}</p>
                  <p className="text-sm text-slate-600">Price: {product.price}</p>
                </div>
              ))}
              {products.length === 0 ? (
                <div className="col-span-full rounded border border-slate-200 bg-slate-50 p-6 text-center text-slate-500">No products found.</div>
              ) : null}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
