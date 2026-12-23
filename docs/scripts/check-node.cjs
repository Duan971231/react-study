const { engines } = require('../package.json')

const majorVersion = Number(process.versions.node.split('.')[0])

if (majorVersion < 18 || majorVersion === 19) {
  console.error(`React Lab 当前使用 Node.js ${process.version}，需要 ${engines.node}。请切换到 Node.js 24 后重试。`)
  process.exitCode = 1
}
