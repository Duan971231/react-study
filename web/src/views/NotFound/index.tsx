import { Link } from 'react-router'
import styles from './index.module.scss'

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <div>
        <h1>404 · 页面不存在</h1>
        <Link to="/">返回首页</Link>
      </div>
    </main>
  )
}
