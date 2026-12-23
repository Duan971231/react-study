import { defineConfig } from 'vitepress'

const knowledgeSidebar = [
  {
    text: '知识笔记',
    items: [
      { text: '项目创建', link: '/notes/项目创建.md' },
      { text: 'JSX基础', link: '/notes/JSX基础.md' },
      { text: '学习笔记', link: '/notes/' },
      { text: '笔记模板', link: '/notes/template' },
      { text: '问题与复盘', link: '/issues/' },
      { text: '问题模板', link: '/issues/template' },
    ],
  },
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'React Lab',
  description: '面向前端开发者的 React 学习站，覆盖组件、状态、Hooks 和交互测试。',
  srcExclude: ['README.md'],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '学习计划', link: '/guide/', activeMatch: '^/guide/' },
      { text: '知识笔记', link: '/notes/', activeMatch: '^/(notes|issues)/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '学习计划',
          items: [
            { text: '从这里开始', link: '/guide/' },
            { text: '技术地图', link: '/guide/skills' },
            { text: '六周学习路线', link: '/guide/roadmap' },
            { text: '实战 · 任务看板', link: '/guide/project' },
            { text: '参考资料', link: '/guide/resources' },
          ],
        },
      ],
      '/notes/': knowledgeSidebar,
      '/issues/': knowledgeSidebar,
    },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize(text) {
              const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' })
              return Array.from(segmenter.segment(text))
                .filter(({ isWordLike }) => isWordLike)
                .map(({ segment }) => segment)
            },
          },
        },
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除搜索',
            backButtonTitle: '返回',
            noResultsText: '没有找到相关内容',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '切换主题',
    footer: { message: 'React Lab · 前端开发者的 React 学习手册' },
  },
})
