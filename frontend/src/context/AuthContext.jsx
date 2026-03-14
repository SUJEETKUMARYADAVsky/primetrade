import { createContext, useContext, useMemo, useState } from 'react'
import { apiRequest } from '../api/client'

const AuthContext = createContext(null)
const ACCESS_TOKEN_KEY = 'primetrade_access'
const REFRESH_TOKEN_KEY = 'primetrade_refresh'
const USER_KEY = 'primetrade_user'

function parseJson(value) {
  if (!value) {
    return null
  }

  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(localStorage.getItem(ACCESS_TOKEN_KEY))
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem(REFRESH_TOKEN_KEY))
  const [user, setUser] = useState(parseJson(localStorage.getItem(USER_KEY)))

  const persistAuth = ({ access, refresh, user: profile }) => {
    setAccessToken(access)
    setRefreshToken(refresh)
    setUser(profile)
    localStorage.setItem(ACCESS_TOKEN_KEY, access)
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh)
    localStorage.setItem(USER_KEY, JSON.stringify(profile))
  }

  const clearAuth = () => {
    setAccessToken(null)
    setRefreshToken(null)
    setUser(null)
    localStorage.removeItem(ACCESS_TOKEN_KEY)
    localStorage.removeItem(REFRESH_TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  const register = async (payload) => {
    return apiRequest('/auth/register/', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }

  const login = async (payload) => {
    const response = await apiRequest('/auth/login/', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
    persistAuth(response.data)
    return response
  }

  const refreshAccessToken = async () => {
    if (!refreshToken) {
      return null
    }

    const response = await apiRequest('/auth/token/refresh/', {
      method: 'POST',
      body: JSON.stringify({ refresh: refreshToken }),
    })

    const nextAccess = response.access || response.data?.access
    if (nextAccess) {
      setAccessToken(nextAccess)
      localStorage.setItem(ACCESS_TOKEN_KEY, nextAccess)
    }

    return nextAccess
  }

  const value = useMemo(
    () => ({
      accessToken,
      refreshToken,
      user,
      register,
      login,
      refreshAccessToken,
      clearAuth,
    }),
    [accessToken, refreshToken, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
