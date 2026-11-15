# Typography 排版

文本（KbText）、标题（KbTitle）与截断（KbEllipsis）三件套，零运行时依赖。

## KbText 文本

<KbText type="secondary">次要文本</KbText> ·
<KbText type="success">成功</KbText> ·
<KbText type="warning">警告</KbText> ·
<KbText type="danger">危险</KbText> ·
<KbText strong>加粗</KbText> ·
<KbText italic>斜体</KbText> ·
<KbText underline>下划线</KbText> ·
<KbText strikethrough>删除线</KbText> ·
<KbText mark>高亮</KbText> ·
<KbText code>const x = 1</KbText> ·
<KbText disabled>禁用</KbText>

## KbTitle 标题

<KbTitle :level="3" copyable>可复制的三级标题</KbTitle>

## KbEllipsis 截断

<div style="width: 200px">
<KbEllipsis content="这是一段很长很长很长很长很长很长很长很长的文本，超出宽度会截断" />
</div>

<div style="width: 260px; margin-top: 8px">
<KbEllipsis :lines="2" content="多行截断：这是一段很长很长很长很长很长很长很长很长很长很长很长的文本，两行后截断，鼠标悬停可看全文。" />
</div>

## API

### KbText Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `type` | `'secondary' \| 'success' \| 'warning' \| 'danger'` | — | 语义色 |
| `strong` / `italic` / `underline` | `boolean` | `false` | 加粗 / 斜体 / 下划线 |
| `strikethrough` | `boolean` | `false` | 删除线（渲染 `<del>`；命名避开 JS 保留字 `delete`） |
| `mark` | `boolean` | `false` | 高亮（渲染 `<mark>`） |
| `code` | `boolean` | `false` | 行内代码（渲染 `<code>`，优先于 mark/delete） |
| `disabled` | `boolean` | `false` | 禁用态 |

### KbTitle Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `level` | `1–6` | `1` | 渲染对应 `h1–h6` |
| `copyable` | `boolean` | `false` | 复制按钮，点击写剪贴板 |

### KbEllipsis Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `content` | `string` | — | 直接传文本（与插槽二选一，title 优先用它） |
| `lines` | `number` | `1` | 最大行数（>1 用 line-clamp） |
| `tooltip` | `boolean` | `true` | 截断时输出原生 `title` 全文提示 |
