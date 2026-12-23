import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const { PROXY_TARGET, VITE_API_BASE_URL: base } = loadEnv(mode, process.cwd(), '')
  const useProxy = Boolean(PROXY_TARGET && base?.startsWith('/'))
  if (
    useProxy &&
    (!/^\/[\w/-]+$/.test(base) || !['http:', 'https:'].includes(new URL(PROXY_TARGET).protocol))
  )
    throw new Error('请检查代理路径和目标地址')
  return {
    plugins: [react()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: {
      proxy: useProxy
        ? { ['^' + base + '(?:/|\\?|$)']: { target: PROXY_TARGET, changeOrigin: true } }
        : undefined,
    },
  }
})
