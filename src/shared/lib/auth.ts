export function getAccessToken() {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem('accessToken')
}

export function getRefreshToken() {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem('refreshToken')
}

export function setAuthTokens(accessToken: string, refreshToken?: string) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem('accessToken', accessToken)
  if (refreshToken) window.localStorage.setItem('refreshToken', refreshToken)
}

export function clearAuth() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem('accessToken')
  window.localStorage.removeItem('refreshToken')
}

export function authFetch(input: RequestInfo, init: RequestInit = {}) {
  const token = getAccessToken()
  const headers = new Headers(init.headers)
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }
  return fetch(input, { ...init, headers })
}
