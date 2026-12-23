import { useState } from 'react'
import Brand from '@/components/Brand'
import styles from './index.module.scss'

type LoginProps = {
  onLogin: () => void
}

export default function Login({ onLogin }: LoginProps) {
  const [visible, setVisible] = useState(false)
  return (
    <main className={styles.login}>
      <section className={styles.intro}>
        <Brand />
        <div className={styles.art} aria-hidden="true">
          <div className={styles.orbit}></div>
          <div className={styles.paper}>
            <small>MY TASKS</small>
            <b>今日计划</b>
            <p>
              <span>✓</span>梳理项目需求
            </p>
            <p>
              <span>✓</span>设计登录页面
            </p>
            <p>
              <span></span>创建任务看板
            </p>
          </div>
          <div className={styles.badge}>✓</div>
        </div>
        <div>
          <h2>每一步，都有条理。</h2>
          <p>用一张看板，整理任务与进度。</p>
        </div>
      </section>
      <section className={styles.panel}>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            onLogin()
          }}
        >
          <Brand className={styles.mobileBrand} />
          <h1>欢迎回来</h1>
          <p>登录拾序，继续你的工作</p>
          <label htmlFor="account">账号</label>
          <input id="account" autoComplete="username" placeholder="请输入账号" />
          <label htmlFor="password">密码</label>
          <div className={styles.password}>
            <input
              id="password"
              type={visible ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="请输入密码"
            />
            <button type="button" aria-pressed={visible} onClick={() => setVisible(!visible)}>
              {visible ? '隐藏' : '显示'}
            </button>
          </div>
          <button className={styles.primary} type="submit">
            登录 <span aria-hidden="true">→</span>
          </button>
          <small>演示模式 · 无需填写账号和密码，直接登录即可</small>
        </form>
      </section>
    </main>
  )
}
