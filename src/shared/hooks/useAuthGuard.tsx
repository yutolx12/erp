"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authFetch, getAccessToken } from '../lib/auth'

export function useAuthGuard(allowedRoles: string[] = [], redirectTo = '/login') {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    let mounted = true
    async function check() {
      setLoading(true)
      const token = getAccessToken()
      if (!token) {
        router.replace(redirectTo)
        return
      }

      try {
        const res = await authFetch('/api/v1/auth/me')
        if (!res.ok) {
          router.replace(redirectTo)
          return
        }
        const body = await res.json()
        const u = body.data
        if (!u) {
          router.replace(redirectTo)
          return
        }
        if (allowedRoles.length > 0 && !allowedRoles.some((r) => (u.roles || []).includes(r))) {
          router.replace('/unauthorized')
          return
        }
        if (mounted) setUser(u)
      } catch (err) {
        router.replace(redirectTo)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    check()
    return () => {
      mounted = false
    }
  }, [allowedRoles.join(',')])

  return { user, loading }
}
