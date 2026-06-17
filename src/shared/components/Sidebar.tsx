"use client"
import Link from 'next/link'
import { Home, Users, Box, Briefcase } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 text-slate-100 shadow-lg shadow-slate-900/10 min-h-screen">
      <div className="border-b border-slate-800 p-5 text-2xl font-semibold tracking-tight text-white">ERP</div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link href="/dashboard" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
              <Home className="w-5 h-5" /> Dashboard
            </Link>
          </li>
          <li>
            <Link href="/users" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
              <Users className="w-5 h-5" /> Users
            </Link>
          </li>
          <li>
            <Link href="/products" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
              <Box className="w-5 h-5" /> Products
            </Link>
          </li>
          <li>
            <Link href="/production" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-white">
              <Briefcase className="w-5 h-5" /> Production
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
