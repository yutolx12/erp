"use client"
import { Bell, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { clearAuth } from '../lib/auth'

interface TopNavProps {
  title?: string
  userName?: string
  userRole?: string
}

export default function TopNav({ title = 'Dashboard', userName, userRole }: TopNavProps) {
  const router = useRouter()

  function handleLogout() {
    clearAuth()
    router.replace('/login')
  }

  return (
    <header className="flex flex-col gap-3 rounded-b-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm shadow-slate-200/40 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="text-lg font-semibold text-slate-900">{title}</div>
        {userRole ? <div className="text-sm text-slate-500">Role: {userRole}</div> : null}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{userName || 'ERP User'}</div>
        <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-white transition hover:bg-slate-900" onClick={handleLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </header>
  )
}
