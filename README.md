<div align="center">

# KB UI

**Vue 3 组件库 + 36 页面模块 + 46 主题 + 工具库 + 参考后端 + 脚手架——零运行时依赖，CSS 变量驱动**

[English](README.en.md) | 简体中文

[![CI](https://github.com/anyuer678/kb-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/anyuer678/kb-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![组件](https://img.shields.io/badge/组件-79-10b981)](https://anyuer678.github.io/kb-ui/)
[![主题](https://img.shields.io/badge/主题-46-8b5cf6)](https://anyuer678.github.io/kb-ui/)
[![npm](https://img.shields.io/badge/npm-四包已发布-cb3837)](https://www.npmjs.com/package/kb-ui-vue)

</div>

> **状态**：`portfolio` · 组件库作品集 · npm 已发布 [`kb-ui-vue`](https://www.npmjs.com/package/kb-ui-vue) · [`@yuer678/kb-utils`](https://www.npmjs.com/package/@yuer678/kb-utils) · [`@yuer678/kb-api`](https://www.npmjs.com/package/@yuer678/kb-api) · [`@yuer678/create-kb`](https://www.npmjs.com/package/@yuer678/create-kb)（脚手架用 scoped 名：npm 无 scope `create-kb` 为同名无关项目）  
> **与 design-assets**：本地设计素材库仅用于文档/PPT/案例配图，**不替换**组件默认主题与运行时皮肤。  
> 📦 发布策略详见 [docs/PUBLISH.md](docs/PUBLISH.md)。

> 📦 **发布策略**详见 [docs/PUBLISH.md](docs/PUBLISH.md)（发布包与内部包的对应关系、两次发布决策的记录）。

> 📦 组件库已发布到 npm：[`kb-ui-vue`](https://www.npmjs.com/package/kb-ui-vue)（`npm i kb-ui-vue`）。工具库、参考后端与脚手架也已发布：[`@yuer678/kb-utils`](https://www.npmjs.com/package/@yuer678/kb-utils)、[`@yuer678/kb-api`](https://www.npmjs.com/package/@yuer678/kb-api)、[`@yuer678/create-kb`](https://www.npmjs.com/package/@yuer678/create-kb)——脚手架用 scoped 名，是因为 npm 上的无 scope `create-kb` 是同名无关项目。

---

## 功能特性

### 组件库（`kb-ui-vue`，79 组件）
- **覆盖常用场景**：基础（Button/Icon/Tag/Space/Divider/Grid）、表单（Input/Select/Checkbox/Radio/Switch/Form/DatePicker/TimePicker/AutoComplete/TreeSelect/Upload/Tree/Cascader/Transfer…）、反馈（Dialog/Drawer/Message/Notification/Tooltip/Popover/Popconfirm…）、数据（Table/Calendar/Statistic/Descriptions/Timeline/Carousel…）、图片（Image/ImagePreview）、滚动与浮层（Affix/BackTop/Anchor/Splitter/Tour/ContextMenu…）
- **全局配置与国际化**：`ConfigProvider` 统一注入 `locale` / `size` / `zIndex` / `theme`；内置 `zh-CN` 与 `en-US` 语言包，运行时一行切换，含文案的组件已全部接入多语言
- **按需引入**：`kb-ui-vue/resolver` 导出 `KbResolver`，配合 `unplugin-vue-components` 自动引入组件及其样式（自动处理 `Row/Col→Grid`、`FormItem→Form` 的样式复用）
- **IDE 类型提示**：构建产出 `dist/global.d.ts`，模板中写 `<KbXxx>` 即可获得补全与类型检查
- **函数式 API**：`message` / `notification` 命令式调用，开箱即用
- **按需样式**：每个组件独立 `style.css`，构建产物 `dist/styles/*` 可单独引入
- **零运行时依赖**：样式全部原生 CSS + 设计 token，无第三方样式框架

#### 组件实现深度标注

| 深度 | 组件 |
|------|------|
| ✅ 基础 | Alert, Avatar, BackTop, Badge, Breadcrumb, Button, Calendar, Card, Carousel, Checkbox, Collapse, ColorPicker, ConfigProvider, CountUp, Descriptions, Dialog, Divider, Drawer, Dropdown, Empty, FloatButton, Icon, Image, Input, InputNumber, InputPassword, Layout, List, Loading, Mentions, Message, Notification, Pagination, Popconfirm, Popover, Progress, QRCode, Radio, Rate, Result, Search, Segmented, Skeleton, Slider, Space, Statistic, Steps, Switch, Tag, Textarea, TimePicker, Tooltip, Upload, VirtualList, Watermark |
| 🔧 进阶 | Affix（吸顶吸底，占位不跳动）, Anchor（滚动高亮导航）, AutoComplete（本地/远程建议）, Cascader（异步加载/清空）, ContextMenu（视口边界翻转）, DatePicker（单日期/范围/多选）, Form（校验+动态字段）, Grid（响应式布局）, ImagePreview（缩放/旋转/键盘切换）, Select（搜索+键盘导航）, Splitter（拖拽/键盘分栏）, Table（排序/分页/固定列/行选择/服务端分页）, Tabs, Timeline, Tour（分步引导）, Transfer（搜索/分页/全选）, Tree（虚拟滚动/拖拽排序）, TreeSelect（树形下拉/单选多选） |

### 近期更新（79 组件 / 全局配置 / 按需引入 / 质量门禁）

- **新增 11 个组件**：`AutoComplete`、`TreeSelect`、`TimePicker`（表单三件套）、`Image`、`ImagePreview`（图片预览）、`Affix`、`BackTop`、`Anchor`（滚动定位三件套）、`Splitter`、`Tour`、`ContextMenu`——每个都含独立 `style.css`、单元测试与文档页
- **再新增 5 个组件**：`Layout`（Header/Sider/Content/Footer 组合布局）、`FloatButton` / `FloatButtonGroup`（悬浮按钮组）、`Mentions`（@ 提及输入）、`VirtualList`（定高虚拟滚动列表）、`QRCode`（零依赖自研二维码编码器，SVG 单 path 渲染，与参考库 `qrcode` 逐位交叉验证一致）——每个均含独立 `style.css`、单元测试、playground 演示与文档页，并接入按需引入与 SSR 冒烟
- **2026-11 新增 6 组件 + 指令层 + 2 交互增强**：`Menu`（纵横双模式/二级子菜单/键盘导航）、`Typography` 三件套（Text 语义色与 mark/code/del、Title 可复制、Ellipsis 单多行截断）、`Masonry` 瀑布流（CSS columns）、`InputOTP` 验证码输入（自动前进/粘贴分发/mask）、`Popselect` 弹出选择（含分组，与 Select 同模型）、`Scrollbar` 自定义滚动条（纵横双轴/autoHide）；`Input` 支持 min/max/step 透传、`Select` 支持分组选项（均闭合 issue）；新增 `v-infinite-scroll` 指令层与 Table 虚拟滚动三阶段（spacer/动态行高/兼容收尾）——全部接入守卫体系（styleEntryMap/all.css/tokens/docs 导航/docs-claims 五件套）并修复其拦截的集成疏漏
- **`ConfigProvider` + 国际化**：`locale` / `size` / `zIndex` / `theme` 统一注入；内置 `zh-CN`、`en-US` 语言包，`useLocale()` 返回响应式 `locale`，切换即时重渲染；Empty / List / Search / Popconfirm / Cascader / Calendar / Carousel / ColorPicker / InputPassword / Pagination / DatePicker / Table / Transfer / Upload / Dialog / Form 共 16 个组件完成文案国际化，主题同步到 `<html data-theme>`
- **按需引入 + IDE 类型**：新增独立构建入口 `kb-ui-vue/resolver`（导出 `KbResolver`）与 `dist/global.d.ts`（70 条全局组件声明）
- **文档**：新增 `guide/i18n.md`、`guide/on-demand.md`、`components/config-provider.md` 以及 16 个新组件文档页（11 + 5），侧边栏已挂载
- **质量门禁补强**：单测 606 例 / 77 个测试文件全绿；新增 **SSR 冒烟测试**（node 环境对全部组件跑 `renderToString`，拦截未做环境判断的 `window` / `document` 访问）、**axe-core 可访问性测试**（13 例，复现并修掉了 ContextMenu 键盘导航缺失、TimePicker / TreeSelect combobox 未命名等真实缺陷）、**覆盖率上报**（v8）与**体积预算校验**（含 tree-shaking 比例，见下）
- **视觉回归重建**：原用例依赖 playground 路由，而该站是「单页 + 侧边 tab」结构并无路由，`/button` 等路径全部 404 —— 等于从未跑通。现改为独立的**确定性取样台**（`packages/ui/visual/harness`，固定 800×520 画布、关动画、内联占位图），覆盖 23 组件 × 3 主题共 **69 张基线**
- **仓库治理**：新增 `CONTRIBUTING.md`、`SECURITY.md`、`CODE_OF_CONDUCT.md`、`.github/CODEOWNERS` 与 Dependabot 配置

### 质量与测试

| 门禁 | 命令 | 说明 |
|------|------|------|
| 单元 / SSR / a11y | `pnpm test` | Vitest 606 例（含 81 例 SSR 冒烟、13 例 axe a11y） |
| 覆盖率 | `pnpm test:coverage` | v8 provider，当前 87%+ 语句覆盖；**低于阈值直接失败**（85/72/84/87） |
| 体积预算 | `pnpm check-size` | 产物原始 / gzip 上限 + 单组件引入的 tree-shaking 比例（当前约 3.6%，阈值 25%） |
| 视觉回归 | `pnpm test:visual` | Playwright 快照比对，69 张基线；`pnpm test:visual:update` 重刷 |
| 端到端 | `pnpm e2e` | 真实浏览器跑 48 项检查：老组件交互 + 17 个新组件 + 主题 token + 文档站（含 5 个新组件文档页渲染） |

> 视觉基线与「操作系统 + 字体渲染 + 浏览器版本」强相关，必须在同一平台生成。本仓库基线在 **Windows** 上生成，CI 里 `visual` job 同样跑 `windows-latest`，已作为**强制门禁**接入。

> `pnpm e2e` 默认假设你已 `pnpm start` 起好服务；加 `--serve` 则由脚本自己拉起 playground(:8070) 与 docs(:8071)、跑完再关掉（CI 用这个）。默认使用 Playwright 自带 Chromium，需要本机 Edge 时可设 `E2E_CHANNEL=msedge`。


### 主题系统（46 套）
- **双维度切换**：12 套颜色主题（violet/teal/rose/ink/neon…）+ 36 套风格主题（圆润/扁平/渐变/玻璃/赛博/终端/水墨/商务/孟菲斯/波普/极简/粉彩/鎏金/丹青…）
- **CSS 变量驱动**：每个主题一个 `[data-theme]` 覆盖文件，运行时一行代码切换
- **深色模式**：`[data-theme]` + `.dark` 组合，自动适配

### 页面模块模板（36 个）
登录 / 注册 / 仪表盘 / 数据大屏 / 任务看板 / 数据分析 / 订单管理 / 用户管理 / 邮件收件箱 / 文件管理 / 博客文章 / 聊天窗口 / 音乐播放器 / 购物结算 / 价格页 / 分步向导 / 图片画廊 / 个人简历 / 宠物商店 / 视频列表 / 落地页 …（playground 内全部可切换预览）

### 通用工具库（`@yuer678/kb-utils`，60+ 函数）
格式化（日期/数字/文件大小/时长/金额）、数组、对象（深拷贝/深合并）、字符串、正则校验、并发控制（pLimit/retry）、防抖节流、存储封装、DOM 工具、**HTTP 请求层**（`createHttp`：baseURL / 参数拼接 / 超时 / 请求响应钩子 / 指数退避重试）

### 参考后端（`@yuer678/kb-api`）
一个可直接 `import` 的 Express 5 + Zod 4 后端，同时充当组件演示的数据源与脚手架模板的后端底座：

- **开箱即用**：`createApp()` 返回可挂载的 Express 应用，`startServer()` 一键起服务（默认 `127.0.0.1:8082`）
- **内置接口**：`/health`（含无前缀探活）、`/api/users`（分页 + 排序 + 搜索，字段与排序键白名单）、`/api/regions`（树形 + `parent` 懒加载）、`/api/regions/tree`、`/api/options`
- **中间件**：统一错误处理（`HttpError` / `notFoundHandler` / `errorHandler`）、Zod 校验中间件 `validate(schema)`、内置 CORS
- **数据层可替换**：`src/data/*` 为确定性内存数据（500 用户 / 440 区域节点 / 240 候选项），路由只依赖访问器，换数据库只需替换这一层
- **与脚手架同源**：`create-kb` 的 `api` 与 `fullstack` 模板后端由 `pnpm sync:api-template` 从本包同步，不存在第二份实现

```bash
pnpm api        # 起本地后端（tsx watch，默认 :8082）
```

### 脚手架模板（create-kb，7 种）
| 模板 | 说明 |
|------|------|
| `base` | 最小可用 Vue 3 + Vite + TS 前端 |
| `starter` | 带完整组件示例的前端 |
| `api` | Express + TypeScript + Zod 后端（源码与 `@yuer678/kb-api` 同步，含 21 例 supertest 测试） |
| `fullstack` | Vue 前端 + Express API + Docker Compose 一键起（后端同样与 `@yuer678/kb-api` 同步） |
| `electron` | Electron 桌面应用骨架（安全模型 + 打包） |
| `react` | React 19 + Vite 前端 |
| `ai` | LLM 工作台（OpenAI 兼容 + SSE 流式 + 聊天前端） |

### DevOps 资产
CI（lint / typecheck / test / coverage / 体积预算 / build / 模板一致性校验，见 `.github/workflows/ci.yml`）、视觉回归独立 job（windows-latest）、端到端独立 job（真实浏览器，脚本自启服务）、GitHub Pages 文档部署、changesets 自动发布、Dependabot 依赖更新、Node 多阶段 Dockerfile 与多服务 docker-compose（在 `fullstack` 模板内）、部署检查清单（见 `docs/devops-模板.md`）

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Vue 3.5 + TypeScript 5.9 |
| 后端 | Express 5 + Zod 4（`@yuer678/kb-api`） |
| 构建 | Vite 8（lib mode）+ tsup |
| 包管理 | pnpm 10 workspace monorepo |
| 测试 | Vitest（606 例单测 + SSR 冒烟 + axe a11y）+ Playwright（e2e + 视觉回归 69 基线） |
| 文档 | Vitepress 1.6 |
| 版本管理 | changesets |

## 快速开始

```bash
pnpm install       # 安装全部依赖
pnpm start         # 启动 playground(:8070) + docs(:8071)
pnpm start:full    # 再额外拉起本地后端 @yuer678/kb-api(:8082)，playground 的「真实接口」示例即可用
```

- **playground** http://localhost:8070 —— 46 主题切换 + 36 模块预览 + 真实接口联调示例
- **docs** http://localhost:8071 —— 组件文档（含 API 表格与真实示例）
- **api** http://localhost:8082/api —— 参考后端（`pnpm api` 单独启动）

### 用 create-kb 创建项目

> ⚠️ npm 上的 `create-kb`（无 scope）是**同名无关项目**（来源 `adamBoualleiguie/knowledge-base`，维护者 `kb-base`）。
> 本仓库脚手架发布为 [`@yuer678/create-kb`](https://www.npmjs.com/package/@yuer678/create-kb)，CLI 命令名仍是 `create-kb`。直接在本仓库以本地方式使用：

```bash
pnpm --filter @yuer678/create-kb build                       # 先构建 CLI
node packages/create-kb/dist/index.js my-app        # 交互式选择模板
node packages/create-kb/dist/index.js my-api --template api   # 直接指定模板（7 选 1）
```

### 修改后端源码后请同步模板

```bash
pnpm sync:api-template          # 把 packages/api 的源码同步进 create-kb 的 api / fullstack 模板
pnpm sync:api-template:check    # 只校验是否漂移（CI 会跑这一步）
```

## 项目结构

```
kb-ui/
├── packages/
│   ├── ui/            # kb-ui-vue 组件库（79 组件；visual/ 为视觉回归取样台与基线）
│   ├── utils/         # @yuer678/kb-utils 工具函数库（含 HTTP 请求层）
│   ├── api/           # @yuer678/kb-api 参考后端（Express + Zod）
│   ├── config/        # 共享工程配置（tsconfig/eslint/prettier/stylelint）
│   └── create-kb/     # 脚手架 CLI（7 种模板，后端模板由 sync 脚本生成）
├── playground/        # 组件演示站（源码直连热更新，含真实接口示例）
├── docs/              # Vitepress 文档站 + DevOps 模板
├── scripts/           # 构建/文档生成/模板同步/e2e 脚本
└── internal-docs/     # 设计文档与实施计划（内部）
```

## 常用命令

```bash
pnpm start            # 启动 playground + docs
pnpm start:full       # 再拉起本地后端（playground 真实接口示例需要）
pnpm api              # 只起参考后端
pnpm lint             # 全部包 lint
pnpm typecheck        # 全部包类型检查
pnpm test             # 全部包单元测试（含 SSR 冒烟 + axe a11y）
pnpm test:coverage    # 组件库测试覆盖率（v8）
pnpm check-size       # 组件库产物体积预算 + tree-shaking 比例校验
pnpm test:visual      # 视觉回归比对（Playwright 快照）
pnpm test:visual:update  # 重刷视觉基线（需与运行平台一致）
pnpm build            # 全部包构建（dist/styles 72 个样式文件）
pnpm e2e              # 端到端测试（需先 pnpm start；加 --serve 由脚本自启服务）
pnpm docs:build       # 构建文档站
pnpm sync:api-template        # 同步 create-kb 后端模板
pnpm sync:api-template:check  # 校验模板与 packages/api 是否一致
```

## 版本与发布

- 组件库与脚手架通过 [changesets](https://github.com/changesets/changesets) 管理版本与 changelog
- 流程：`pnpm changeset` → 推代码 → CI 跑校验 → 合并 → **手动**触发 `release.yml`（选 `dry_run` 可先演练）
- 发版**不会**随合并自动进行，避免不可逆的外部动作被代码合并顺带触发
- `NPM_TOKEN` 必须是带 publish 权限的 npm Automation token；未配置时发布任务会安全跳过
- 哪些包参与发布由 `.changeset/config.json` 的 `ignore` 决定，完整清单、排障与发布后验证见 [`internal-docs/releasing.md`](internal-docs/releasing.md)

## 文档

- [组件文档站](https://anyuer678.github.io/kb-ui/)（部署后生效）
- `docs/` 下含组件 API、主题定制指南、后端模块说明、DevOps 模板
- `internal-docs/` 下含设计文档（specs）与实施计划（plans）

## 贡献

- 动手前请先读 [`CONTRIBUTING.md`](CONTRIBUTING.md)：环境要求、「改组件库」与「改其它模块」的流程差异、提交前自查清单
- 安全问题请**不要**开公开 issue，按 [`SECURITY.md`](SECURITY.md) 的方式私下反馈
- 社区交流遵循 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)；代码归属与审查见 [`.github/CODEOWNERS`](.github/CODEOWNERS)
- 组件库的改动请带上 changeset（`pnpm changeset`）与配套测试；视觉有变化时记得 `pnpm test:visual:update` 重刷基线

## 免责声明

本项目按 **MIT** 协议以「现状」（AS IS）提供，作者与贡献者**不对使用本项目产生的任何直接、间接、偶然或后果性损失负责**。本项目以功能演示与学习交流为主要目的，架构设计、安全基线、容错机制与性能表现均未按生产级标准验证，**不适用于实际生产环境或关键业务场景**。任何部署于生产系统、对外提供服务或接入真实业务工作流的做法，均属使用者的自主决策行为，由此产生的任何不良后果，作者均不承担任何责任。

## 生态

本项目属于 [作品体系](https://anyuer678.github.io/yuer.dev/map) 中的 **UI 工程基建** 主线——Vue 3 组件库 + 脚手架四包（`kb-ui-vue` / `create-kb` 等，均发 npm）。

真实生产使用（dogfooding）：

- [yuer.dev 作品地图页](https://anyuer678.github.io/yuer.dev/map) —— 由 `kb-ui-vue@0.4.2` 驱动（KbCard / KbTag / KbDivider 按需引入），源码见 [yuer.dev/src/pages/Map.vue](https://github.com/anyuer678/yuer.dev/blob/main/src/pages/Map.vue)

新项目脚手架：`npm create create-kb` 可直接生成带 CI / changesets / 质量基线的仓库骨架。

## License

[MIT License](LICENSE) — Copyright (c) 2026 anyuer678

### 协议要点

- ✅ 自由使用、修改、分发（保留版权声明与许可声明即可）
- ✅ 可用于商业项目
- ℹ️ 本项目按「现状」（AS IS）提供，作者不承担担保与责任（见上方免责声明）
