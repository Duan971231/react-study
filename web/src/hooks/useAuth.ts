import { useState } from 'react'
import { clearAuth, isLoggedIn, saveLogin } from '@/utils/storage'

export function useAuth() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn)

  function login() {
    saveLogin()
    setLoggedIn(true)
  }

  function logout() {
    clearAuth()
    setLoggedIn(false)
  }

  return { loggedIn, login, logout }
}
