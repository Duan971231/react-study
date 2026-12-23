import { NavLink, Outlet } from 'react-router'
import Brand from '@/components/Brand'
import Header from '@/components/Header'
import styles from './index.module.scss'

export default function Layout({ onLogout }: { onLogout: () => void }) {
  return (
    <div className={styles.workspace}>
      <aside>
        <Brand />
        <nav>
          <NavLink to="/">任务看板</NavLink>
        </nav>
      </aside>
      <main>
        <Header onLogout={onLogout} />
        <Outlet />
      </main>
    </div>
  )
}
