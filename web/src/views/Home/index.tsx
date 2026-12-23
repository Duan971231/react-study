import styles from './index.module.scss'

export default function Home() {
  return (
    <section className={styles.board}>
      <h1>任务看板</h1>
      <p>示例任务 · 只读预览</p>
      <div className={styles.columns}>
        {['待处理', '进行中', '已完成'].map((status, index) => (
          <article key={status}>
            <strong>{status}</strong>
            <p>{['创建任务看板', '设计登录页面', '梳理项目需求'][index]}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
