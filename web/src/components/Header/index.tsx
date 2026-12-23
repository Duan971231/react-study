import styles from './index.module.scss'

export default function Header({ onLogout }: { onLogout: () => void }) {
  return (
    <header className={styles.header}>
      我的工作区<button onClick={onLogout}>退出登录</button>
    </header>
  )
}
