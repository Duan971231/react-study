# React Lab

面向前端开发者的 React 学习文档站，使用 VitePress 1.6.4。

## 启动

使用 Node.js 24 和 Yarn Classic。在 `react_study` 根目录执行以下命令。

```powershell
cd docs
yarn install --frozen-lockfile
yarn dev
```

打开终端显示的地址。使用 `yarn build` 生成 `.vitepress/dist/`，使用 `yarn preview` 预览构建结果。

## 维护

- `guide/` 对应学习计划 `/guide/`，包含入门、技术地图、六周路线和实战。
- `notes/` 对应知识笔记 `/notes/`，可复制模板并添加索引链接。
- `issues/` 用于问题复盘，使用知识笔记侧边栏。
- `.vitepress/config.ts` 配置导航和搜索，`.vitepress/theme/` 管理首页。
