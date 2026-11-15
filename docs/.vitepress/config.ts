import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { readFileSync } from 'node:fs'

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
// 版本号直接从组件库 package.json 读取，避免文档站与发布版本脱节
const uiVersion = JSON.parse(readFileSync(resolve(rootDir, 'packages/ui/package.json'), 'utf8'))
  .version as string

export default defineConfig({
  lang: 'zh-CN',
  title: 'KB UI · Vue 3 组件库',
  description: '一套自建的 Vue 3 组件库与工程模板：73 组件 · 46 主题 · 36 页面模块 · npm 四包已发布，零运行时依赖，CSS 变量驱动',
  // 浏览器级 /favicon.ico 404 的兜底：data-URI 内联图标，不依赖 base 子路径
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22%237c3aed%22%2F%3E%3Crect%20x%3D%226.5%22%20y%3D%228%22%20width%3D%2219%22%20height%3D%2216%22%20rx%3D%222.5%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M6.5%2013h19%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%2F%3E%3Ccircle%20cx%3D%229.5%22%20cy%3D%2210.5%22%20r%3D%221.1%22%20fill%3D%22%23fff%22%2F%3E%3Ccircle%20cx%3D%2212.5%22%20cy%3D%2210.5%22%20r%3D%221.1%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E' }],
    // SEO：canonical（首页）
    ['link', { rel: 'canonical', href: 'https://anyuer678.github.io/kb-ui/' }],
    // 社交分享卡片（X/Telegram/Discord 抓取 OG 标签渲染预览卡）
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'KB UI' }],
    ['meta', { property: 'og:title', content: 'KB UI · Vue 3 组件库' }],
    ['meta', { property: 'og:description', content: '一套自建的 Vue 3 组件库与工程模板：73 组件 · 46 主题 · 36 页面模块 · npm 四包已发布，零运行时依赖，CSS 变量驱动' }],
    ['meta', { property: 'og:url', content: 'https://anyuer678.github.io/kb-ui/' }],
    ['meta', { property: 'og:image', content: 'https://anyuer678.github.io/kb-ui/og-image.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
['meta', { name: 'twitter:image', content: 'https://anyuer678.github.io/kb-ui/og-image.png' }],
  ],
  // GitHub Pages 部署到 /kb-ui/ 子路径时通过 BASE_URL 覆盖
  base: process.env.BASE_URL ?? '/',
  // SEO：生成 sitemap.xml（hostname 会自动拼接 base 子路径）
  sitemap: { hostname: 'https://anyuer678.github.io/kb-ui/' },
  vite: {
    define: { __KB_VERSION__: JSON.stringify(uiVersion) },
    server: { port: 8071 },
    resolve: {
      alias: {
        // pnpm workspace symlink 在 Vite 5.x 的 Rollup 解析器中不可靠，
        // 显式指向 packages/ui 以确保 docs 构建能找到入口
        'kb-ui-vue': resolve(dirname(fileURLToPath(import.meta.url)), '../../packages/ui/src/index.ts'),
        '@kb/ui': resolve(dirname(fileURLToPath(import.meta.url)), '../../packages/ui/src'),
      },
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/quickstart' },
      { text: '后端', link: '/guide/backend' },
      { text: '组件', link: '/components/button' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速上手', link: '/guide/quickstart' },
            { text: '按需引入', link: '/guide/on-demand' },
            { text: '主题定制', link: '/guide/theme' },
            { text: '国际化', link: '/guide/i18n' },
            { text: '后端模块与请求层', link: '/guide/backend' },
          ],
        },
      ],
      '/components/': [
        {
          text: '全局',
          items: [{ text: 'ConfigProvider 全局配置', link: '/components/config-provider' }],
        },
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Tag 标签', link: '/components/tag' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Divider 分割线', link: '/components/divider' },
            { text: 'Grid 栅格', link: '/components/grid' },
            { text: 'Typography 排版', link: '/components/typography' },
          ],
        },
        {
          text: '表单组件',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Switch 开关', link: '/components/switch' },
            { text: 'Select 选择器', link: '/components/select' },
          ],
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Tooltip 文字提示', link: '/components/tooltip' },
            { text: 'Dialog 对话框', link: '/components/dialog' },
            { text: 'Message 消息提示', link: '/components/message' },
          ],
        },
        {
          text: '数据展示',
          items: [
            { text: 'Table 表格', link: '/components/table' },
            { text: 'Badge 徽标', link: '/components/badge' },
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Progress 进度条', link: '/components/progress' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Alert 警告提示', link: '/components/alert' },
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: 'Empty 空状态', link: '/components/empty' },
            { text: 'Statistic 统计数值', link: '/components/statistic' },
            { text: 'Descriptions 描述列表', link: '/components/descriptions' },
            { text: 'Calendar 日历', link: '/components/calendar' },
            { text: 'Timeline 时间线', link: '/components/timeline' },
            { text: 'Carousel 轮播图', link: '/components/carousel' },
            { text: 'Image 图片', link: '/components/image' },
            { text: 'ImagePreview 图片预览', link: '/components/image-preview' },
            { text: 'VirtualList 虚拟列表', link: '/components/virtual-list' },
            { text: 'QRCode 二维码', link: '/components/qrcode' },
          ],
        },
        {
          text: '导航组件',
          items: [
            { text: 'Breadcrumb 面包屑', link: '/components/breadcrumb' },
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Pagination 分页', link: '/components/pagination' },
            { text: 'Steps 步骤条', link: '/components/steps' },
            { text: 'Dropdown 下拉菜单', link: '/components/dropdown' },
            { text: 'Segmented 分段控制器', link: '/components/segmented' },
            { text: 'Anchor 锚点', link: '/components/anchor' },
            { text: 'Menu 菜单', link: '/components/menu' },
          ],
        },
        {
          text: '表单扩展',
          items: [
            { text: 'Form 表单', link: '/components/form' },
            { text: 'DatePicker 日期选择', link: '/components/date-picker' },
            { text: 'InputNumber 数字输入', link: '/components/input-number' },
            { text: 'Textarea 文本域', link: '/components/textarea' },
            { text: 'Search 搜索框', link: '/components/search' },
            { text: 'Upload 文件上传', link: '/components/upload' },
            { text: 'Tree 树形控件', link: '/components/tree' },
            { text: 'ColorPicker 颜色选择', link: '/components/color-picker' },
            { text: 'Transfer 穿梭框', link: '/components/transfer' },
            { text: 'Cascader 级联选择', link: '/components/cascader' },
            { text: 'InputOTP 验证码输入', link: '/components/input-otp' },
            { text: 'Rate 评分', link: '/components/rate' },
            { text: 'Slider 滑块', link: '/components/slider' },
            { text: 'InputPassword 密码输入', link: '/components/input-password' },
            { text: 'AutoComplete 自动补全', link: '/components/autocomplete' },
            { text: 'TreeSelect 树选择', link: '/components/tree-select' },
            { text: 'TimePicker 时间选择', link: '/components/time-picker' },
            { text: 'Mentions 提及', link: '/components/mentions' },
          ],
        },
        {
          text: '布局组件',
          items: [
            { text: 'Layout 布局', link: '/components/layout' },
            { text: 'Masonry 瀑布流', link: '/components/masonry' },
          ],
        },
        {
          text: '反馈与功能',
          items: [
            { text: 'Collapse 折叠面板', link: '/components/collapse' },
            { text: 'Drawer 抽屉', link: '/components/drawer' },
            { text: 'Popover 气泡卡片', link: '/components/popover' },
            { text: 'Popselect 弹出选择', link: '/components/popselect' },
            { text: 'Scrollbar 滚动条', link: '/components/scrollbar' },
            { text: 'Popconfirm 气泡确认', link: '/components/popconfirm' },
            { text: 'Notification 通知', link: '/components/notification' },
            { text: 'Result 结果页', link: '/components/result' },
            { text: 'Watermark 水印', link: '/components/watermark' },
            { text: 'Loading 加载中', link: '/components/loading' },
            { text: 'CountUp 数字滚动', link: '/components/count-up' },
            { text: 'List 列表', link: '/components/list' },
            { text: 'BackTop 回到顶部', link: '/components/back-top' },
            { text: 'Affix 固钉', link: '/components/affix' },
            { text: 'Splitter 分隔面板', link: '/components/splitter' },
            { text: 'Tour 漫游式引导', link: '/components/tour' },
            { text: 'ContextMenu 右键菜单', link: '/components/context-menu' },
            { text: 'FloatButton 悬浮按钮', link: '/components/float-button' },
          ],
        },
      ],
    },
  },
})
