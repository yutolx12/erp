"use client"

import { useEffect, useState } from 'react'
import Sidebar from '../../src/shared/components/Sidebar'
import TopNav from '../../src/shared/components/TopNav'
import { useAuthGuard } from '../../src/shared/hooks/useAuthGuard'
import { authFetch } from '../../src/shared/lib/auth'

export default function UsersPage() {
  const { user, loading } = useAuthGuard(['ADMIN'])
  const [error, setError] = useState('')
  const [users, setUsers] = useState<any[]>([])

  useEffect(() => {
    async function loadUsers() {
      const res = await authFetch('/api/v1/users')
      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: 'Unable to load users' }))
        setError(body.message || 'Unable to load users')
        return
      }
      const body = await res.json()
      setUsers(body.data || [])
    }
    loadUsers()
  }, [])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-slate-900">Loading...</div>
  }

  return (
    <div className="flex text-slate-900">
      <Sidebar />
      <div className="flex-1 min-h-screen bg-slate-100">
        <TopNav title="Users" userName={user?.fullName} userRole={(user?.roles || []).join(', ')} />
        <main className="p-6">
          {error ? <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}
          <div className="rounded-lg bg-white p-6 shadow-sm border border-slate-200">
            <h1 className="mb-4 text-xl font-semibold text-slate-900">Users</h1>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-slate-900">Email</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-slate-900">Name</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold text-slate-900">Roles</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm text-slate-700">{item.email}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{item.fullName}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{(item.roles || []).map((r: any) => r.role?.name).join(', ')}</td>
                    </tr>
                  ))}
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-6 text-center text-sm text-slate-500">
                        No users found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
