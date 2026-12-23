# 拾序 · React 学习项目

在 web 目录使用 Node.js 24 和 Yarn 1.22。首次拉取执行 `yarn install --frozen-lockfile`，随后执行 `yarn dev`，打开终端显示的地址。当前工作区已安装依赖。

## 登录与验证

访问 / 会跳转到 /login。账号、密码可留空，点击登录或按回车进入只读看板。刷新后保留登录状态，点击退出登录会清除当前标签页的演示状态和 access_token。访问 /missing 可查看 404。

演示登录不发送账号密码，也不生成 Token。正式接入时，在 `src/hooks/useAuth.ts` 中处理后端登录结果，在 `src/utils/storage.ts` 中替换演示状态的存取逻辑。接口权限由服务端校验。

## 目录约定

- `src/router/index.tsx` 统一配置路由和登录守卫。`src/layout` 提供侧栏、页头和子路由出口。
- `src/views` 存放页面，`src/components` 存放共享组件。每个目录内的 `index.tsx` 与 `index.module.scss` 分别管理组件和局部样式。
- `src/styles` 存放全局样式、重置规则和共享变量。Brand 的文字和图标样式集中在 `src/components/Brand/index.module.scss`。

## HTTP 和环境变量

- .env 设置 VITE_API_TIMEOUT，单位为毫秒，默认 10000。
- .env.development 中 VITE_API_BASE_URL 默认为 /api，PROXY_TARGET 默认为 http://localhost:8080。可以在 .env.development.local 覆盖，修改后重启开发服务。代理保留 /api 前缀。
- .env.production 默认使用同源 /api。部署 dist 时为 /api 配置反向代理，其他前端路由回退到 index.html。也可以在构建前指定完整 API 地址并在后端允许跨域。VITE_ 变量公开可见，请勿写入密钥。

从 @/api/http 导入 http，在异步函数中调用 `await http.get('/users')`，开发环境默认转发至 http://localhost:8080/api/users。该路径仅作示例。请求会读取 sessionStorage 中的 access_token，并为 API 同源请求附加 Bearer 头。响应保留 Axios 原始结构，调用方通过 response.data 取值，捕获异常后可展示 error.message。401 会清除登录状态并返回登录页。

## 项目检查

- `yarn lint` 检查代码，`yarn format` 格式化。
- `yarn typecheck` 检查类型，`yarn build` 检查类型并生成 dist。
- `yarn preview` 在本地预览构建结果。
