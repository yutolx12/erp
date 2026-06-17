"use client"
import Sidebar from '../../src/shared/components/Sidebar'
import TopNav from '../../src/shared/components/TopNav'
import KpiCard from '../../src/shared/components/KpiCard'
import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useAuthGuard } from '../../src/shared/hooks/useAuthGuard'
import { authFetch } from '../../src/shared/lib/auth'

export default function DashboardPage() {
  const { user, loading } = useAuthGuard()
  const [kpis, setKpis] = useState({ employees: 0, productionOrders: 0, rawMaterials: 0, products: 0 })
  const [series, setSeries] = useState<any[]>([])

  useEffect(() => {
    async function load() {
      const apiFetch = async (url: string) => {
        const res = await authFetch(url)
        if (!res.ok) return { data: [] }
        return res.json()
      }

      const [empRes, prodRes, matRes, pRes] = await Promise.all([
        apiFetch('/api/v1/employees'),
        apiFetch('/api/v1/production'),
        apiFetch('/api/v1/materials'),
        apiFetch('/api/v1/products')
      ])

      setKpis({
        employees: empRes.data?.length || 0,
        productionOrders: prodRes.data?.length || 0,
        rawMaterials: matRes.data?.length || 0,
        products: pRes.data?.length || 0,
      })
      setSeries([{ name: 'Completed', data: [{ x: 'Mon', y: 4 }, { x: 'Tue', y: 6 }, { x: 'Wed', y: 3 }, { x: 'Thu', y: 8 }, { x: 'Fri', y: 5 }] }])
    }

    load()
  }, [])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-900">Loading...</div>
  }

  return (
    <div className="flex text-slate-900">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-slate-100">
        <TopNav title="Dashboard" userName={user?.fullName} userRole={(user?.roles || []).join(', ')} />
        <main className="p-6">
          <div className="grid grid-cols-4 gap-4 mb-6">
            <KpiCard title="Employees" value={kpis.employees} />
            <KpiCard title="Production Orders" value={kpis.productionOrders} />
            <KpiCard title="Raw Materials" value={kpis.rawMaterials} />
            <KpiCard title="Products" value={kpis.products} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 bg-white border border-slate-200 p-4 rounded shadow-sm">
              <div className="text-lg font-semibold mb-2 text-slate-900">Production Trend</div>
              <div style={{ width: '100%', height: 240 }}>
                <ResponsiveContainer>
                  <LineChart data={series[0]?.data || []}>
                    <XAxis dataKey="x" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="y" stroke="#4F46E5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-1">
              <div className="bg-white border border-slate-200 p-4 rounded mb-4 text-slate-900 shadow-sm">Recent Activities</div>
              <div className="bg-white border border-slate-200 p-4 rounded text-slate-900 shadow-sm">Quick Actions</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
