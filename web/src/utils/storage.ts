const loginKey = 'demo-login'
const tokenKey = 'access_token'

export function isLoggedIn() {
  return sessionStorage.getItem(loginKey) === '1'
}

export function saveLogin() {
  sessionStorage.setItem(loginKey, '1')
}

export function getAccessToken() {
  return sessionStorage.getItem(tokenKey)
}

export function clearAuth() {
  sessionStorage.removeItem(loginKey)
  sessionStorage.removeItem(tokenKey)
}
