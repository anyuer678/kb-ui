# Popselect 弹出选择

点击任意触发内容弹出选项列表（Dropdown 变体）：面板经 Teleport 挂 body，点击外部关闭，支持键盘导航与 disabled。

## 基础用法

```vue
<template>
  <KbPopselect v-model="value" :options="options" :panel-width="140">
    <KbButton>筛选：{{ value || '全部' }}</KbButton>
  </KbPopselect>
</template>
<script setup>
import { ref } from 'vue'
const value = ref('')
const options = [
  { label: '全部', value: '' },
  { label: '已发布', value: 'published' },
  { label: '草稿', value: 'draft', disabled: false },
]
</script>
```

<KbPopselect :options="[{ label: '全部', value: '' }, { label: '已发布', value: 'p' }, { label: '草稿', value: 'd' }]" v-model="demo"><KbButton>状态：{{ demo || '全部' }}</KbButton></KbPopselect>

<script setup>
import { ref as _ref } from 'vue'
const demo = _ref('')
</script>

## API

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `string \| number` | — | 选中值 |
| `options` | `PopselectItem[]` | — | 选项列表；支持分组项 `{ label: 组标题, options: [...] }`（与 Select 同模型），可与散选项混排 |
| `disabled` | `boolean` | `false` | 禁用（不展开） |
| `panelWidth` | `number` | — | 面板宽度（px），默认随内容 |

### 事件

| 事件 | 参数 | 说明 |
|---|---|---|
| `update:modelValue` | `value` | 选中选项 |
| `change` | `value` | 同上 |

## 键盘

Enter/Space 开关并选中；↑/↓ 移动高亮（跳过 disabled）；Home/End 首尾；Escape 关闭；点击面板外关闭（面板 Teleport 到 body）。
