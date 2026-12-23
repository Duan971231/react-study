import { useState, version } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>React {version}</h1>
      <button onClick={() => setCount((value) => value + 1)}>点击次数 · {count}</button>
      <p>编辑 <code>src/App.tsx</code>，保存后查看变化。</p>
    </main>
  )
}
