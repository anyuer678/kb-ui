# Masonry 瀑布流

CSS multi-column 实现的瀑布流容器：子项自动纵向排列填充列，`break-inside: avoid` 防跨列断裂。起步版（CSS columns），不做 JS 精确排布与动态列数。

## 基础用法

```vue
<template>
  <KbMasonry :columns="3" :gap="16">
    <div v-for="i in 12" :key="i" class="card">卡片 {{ i }}</div>
  </KbMasonry>
</template>
```

<KbMasonry :columns="3"><div style="height:80px;background:var(--kb-color-bg-code,rgba(0,0,0,.05));border-radius:6px"></div><div style="height:120px;background:var(--kb-color-primary-bg,rgba(16,137,255,.08));border-radius:6px"></div><div style="height:60px;background:var(--kb-color-bg-code,rgba(0,0,0,.05));border-radius:6px"></div><div style="height:100px;background:var(--kb-color-mark,#ffe58f);border-radius:6px"></div></KbMasonry>

## API

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `columns` | `number` | `3` | 列数（自动收敛 ≥1） |
| `gap` | `number` | `16` | 列间距（px） |

## 说明

- 子项通过 CSS `break-inside: avoid` 防止跨列断裂，纵向间距由 `style.css` 内置（16px）；
- 内容顺序按列填充（先左列后右列），如需按行优先请等待 JS 排布版；
- 进阶版（JS 绝对定位精确排布、动态列数响应式）为后续候选。
