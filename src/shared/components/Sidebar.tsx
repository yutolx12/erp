"use client"
import Link from 'next/link'
import { Home, Users, Box, Briefcase, UserCircle } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useAuthGuard } from '../hooks/useAuthGuard'

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useAuthGuard()

  const roles: string[] = user?.roles || []
  const isStaffOnly = roles.length > 0 && !roles.includes('ADMIN') && !roles.includes('MANAGER')

  const linkClass = (href: string) =>
    `flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition ${
      pathname === href
        ? 'bg-slate-700 text-white'
        : 'text-slate-200 hover:bg-slate-800 hover:text-white'
    }`

  return (
    <aside className="w-72 bg-slate-900 text-slate-100 shadow-lg shadow-slate-900/10 min-h-screen">
      <div className="border-b border-slate-800 p-5 text-2xl font-semibold tracking-tight text-white">ERP</div>
      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link href="/dashboard" className={linkClass('/dashboard')}>
              <Home className="w-5 h-5" /> Dashboard
            </Link>
          </li>
          
          {/* Akun Pribadi — hanya tampil untuk STAFF */}
          {isStaffOnly && (
            <li>
              <Link href="/account" className={linkClass('/account')}>
                <UserCircle className="w-5 h-5" /> Profile
              </Link>
            </li>
          )}

          {/* Users — hanya tampil untuk ADMIN dan MANAGER */}
          {!isStaffOnly && (
            <li>
              <Link href="/users" className={linkClass('/users')}>
                <Users className="w-5 h-5" /> Users
              </Link>
            </li>
          )}

          <li>
            <Link href="/products" className={linkClass('/products')}>
              <Box className="w-5 h-5" /> Products
            </Link>
          </li>
          <li>
            <Link href="/production" className={linkClass('/production')}>
              <Briefcase className="w-5 h-5" /> Production
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
