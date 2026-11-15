# Scrollbar 滚动条

自定义覆盖滚动条（隐藏原生滚动条，overlay track+thumb）：支持拖拽、点击轨道翻页、hover 显示 / 自动隐藏。

## 基础用法

```vue
<template>
  <KbScrollbar :height="300" :auto-hide="800">
    <div v-for="i in 50" :key="i" style="padding: 8px">条目 {{ i }}</div>
  </KbScrollbar>
</template>
```

<KbScrollbar :height="180"><div v-for="i in 24" :key="i" style="padding: 6px 10px;border-bottom:1px solid var(--kb-color-border)">条目 {{ i }}</div></KbScrollbar>

## API

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `height` | `number` | — | 容器高度（px）；不传由外部样式决定 |
| `autoHide` | `number` | `800` | 交互后自动隐藏延时（ms）；`0` 常显 |

## 横向模式

`orientation="horizontal"` 时轨道位于底部，基于横向溢出（`scrollWidth`）计算 thumb；拖拽/点击翻页沿 `scrollLeft` 方向。

## 说明

- v1.1 起支持 `orientation`（vertical/horizontal）；此前仅纵向；

- 内层为真实滚动容器（原生滚动条已隐藏），外层 overlay 轨道；
- thumb 高度按 `clientHeight/scrollHeight` 比例，最小 20px；拖拽与点击轨道翻页均支持；
- v1 仅纵向；横向滚动条为后续候选。
