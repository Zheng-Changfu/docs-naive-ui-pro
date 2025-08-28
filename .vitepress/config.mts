import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Naive UI Pro",
  description: "docs for naive ui pro",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '指南', link: '/router-plugins/intro' },
      { text: '交流群', link: '/community' },
      { text: '组件', link: 'https://naive-ui.pro-components.cn/' },
    ],

    sidebar: [
      {
        text: '简介',
        items: [
          { text: '快速开始', link: '/guide/quick-start' },
        ]
      },
      {
        text: '路由插件',
        items: [
          { text: '概述', link: '/router-plugins/intro' },
          { text: 'progressPlugin', link: '/router-plugins/progressPlugin' },
          { text: 'documentTitlePlugin', link: '/router-plugins/documentTitlePlugin' },
          { text: 'breadcrumbPlugin', link: '/router-plugins/breadcrumbPlugin' },
          { text: 'linkPlugin', link: '/router-plugins/linkPlugin' },
          { text: 'layoutFalsyPlugin', link: '/router-plugins/layoutFalsyPlugin' },
          { text: 'transitionPlugin', link: '/router-plugins/transitionPlugin' },
          { text: 'autoRedirectPlugin', link: '/router-plugins/autoRedirectPlugin' },
          { text: 'refreshPlugin', link: '/router-plugins/refreshPlugin' },
          { text: 'keepAlivePlugin', link: '/router-plugins/keepAlivePlugin' },
          { text: 'nMenuPlugin', link: '/router-plugins/nMenuPlugin' },
          { text: 'nestedRouteRenderPlugin', link: '/router-plugins/nestedRouteRenderPlugin' },
          { text: 'visitedRoutesPlugin', link: '/router-plugins/visitedRoutesPlugin' },
          { text: 'tabsPlugin', link: '/router-plugins/tabsPlugin' },
          { text: 'rbacAccessPlugin', link: '/router-plugins/rbacAccessPlugin' },
          { text: 'stateCleanupPlugin', link: '/router-plugins/stateCleanupPlugin' },
          { text: '插件开发', link: '/router-plugins/devPlugin' },
        ]
      },
      {
        text: 'Pinia 插件',
        items: [
          { text: 'preferencePlugin', link: '/pinia-plugins/preferencePlugin' },
        ]
      },
      {
        text: '请求插件',
        items: [
          { text: 'messageTipAfterRequestFinally', link: '/request-plugins/messageTipAfterRequestFinallyPlugin' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Zheng-Changfu/naive-ui-pro' },
    ]
  }
})
