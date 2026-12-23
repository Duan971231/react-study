import styles from './index.module.scss'

export default function Brand({ className = '' }: { className?: string }) {
  return (
    <strong className={`${styles.brand} ${className}`.trim()}>
      <i aria-hidden="true">✓</i>拾序
    </strong>
  )
}
