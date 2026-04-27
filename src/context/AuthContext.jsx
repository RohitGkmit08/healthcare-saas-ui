/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  getCurrentUser,
  loginWithEmail,
  logoutUser,
  onAuthStateChange,
} from '../services/firebase.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser())
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChange((nextUser) => {
      setUser(nextUser)
      setIsLoading(false)
    })

    return unsubscribe
  }, [])

  const login = async (email, password) => {
    try {
      setAuthError('')
      await loginWithEmail(email, password)
      return true
    } catch (error) {
      setAuthError(error.message || 'Unable to login right now.')
      return false
    }
  }

  const logout = async () => {
    await logoutUser()
  }

  const value = useMemo(
    () => ({
      user,
      isLoading,
      authError,
      login,
      logout,
      clearAuthError: () => setAuthError(''),
    }),
    [authError, isLoading, user],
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
