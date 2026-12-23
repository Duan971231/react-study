import axios from 'axios'
import { clearAuth, getAccessToken } from '@/utils/storage'

const timeout = Number(import.meta.env.VITE_API_TIMEOUT)
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: Number.isFinite(timeout) && timeout > 0 ? timeout : 10000,
})

http.interceptors.request.use((config) => {
  const token = getAccessToken()
  const url = new URL(http.getUri(config), location.origin)
  const api = new URL(http.defaults.baseURL!, location.origin)
  if (token && url.origin === api.origin && !config.headers.has('Authorization')) {
    config.headers.set('Authorization', 'Bearer ' + token)
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        clearAuth()
        if (location.pathname !== '/login') location.replace('/login')
      }
      if (error.code === 'ECONNABORTED') error.message = '请求超时，请稍后重试'
      else if (error.code === 'ERR_NETWORK') error.message = '网络连接失败，请检查服务地址'
    }
    return Promise.reject(error)
  },
)
