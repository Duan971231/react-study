import { Navigate, Route, Routes } from 'react-router'
import { useAuth } from '@/hooks/useAuth'
import Layout from '@/layout'
import Home from '@/views/Home'
import Login from '@/views/Login'
import NotFound from '@/views/NotFound'

export default function AppRoutes() {
  const { loggedIn, login, logout } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={loggedIn ? <Navigate replace to="/" /> : <Login onLogin={login} />}
      />
      <Route element={loggedIn ? <Layout onLogout={logout} /> : <Navigate replace to="/login" />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
