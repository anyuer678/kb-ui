# Menu 菜单

导航菜单，支持纵向/横向布局与二级子菜单（数据驱动）。

## 基础用法

```vue
<template>
  <KbMenu :items="items" v-model="active" />
</template>
<script setup>
import { ref } from 'vue'
const active = ref('home')
const items = [
  { label: '首页', key: 'home' },
  { label: '设置', key: 'settings', children: [
    { label: '个人资料', key: 'profile' },
    { label: '安全', key: 'security' },
  ] },
  { label: '归档', key: 'archive', disabled: true },
]
</script>
```

<KbMenu :items="[{ label: '首页', key: 'home' }, { label: '设置', key: 'settings', children: [{ label: '个人资料', key: 'profile' }] }, { label: '归档', key: 'archive', disabled: true }]" v-model="demoActive"></KbMenu>

<script setup>
import { ref as _ref } from 'vue'
const demoActive = _ref('home')
</script>

## 横向模式

<KbMenu mode="horizontal" :items="[{ label: '首页', key: 'h' }, { label: '文档', key: 'd', children: [{ label: '指南', key: 'g' }] }]"></KbMenu>

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `items` | `MenuItemData[]` | `[]` | 菜单数据；`children` 非空渲染为子菜单 |
| `mode` | `'vertical' \| 'horizontal'` | `'vertical'` | 布局方向（键盘方向键随之变化） |
| `modelValue` | `string` | `''` | 当前激活的叶子 key |

### MenuItemData

| 属性 | 类型 | 说明 |
|---|---|---|
| `label` | `string` | 显示文案 |
| `key` | `string` | 唯一标识 |
| `disabled` | `boolean` | 禁用 |
| `children` | `MenuItemData[]` | 子菜单项（非空即子菜单） |

### 事件

| 事件 | 参数 | 说明 |
|---|---|---|
| `update:modelValue` | `key: string` | 激活叶子变化（点击或方向键） |
| `change` | `key: string` | 同上 |
| `select` | `item: MenuItemData` | 选中叶子项对象 |

## 键盘

- `vertical`：↑/↓ 在可用叶子间循环
- `horizontal`：←/→ 循环
- 子菜单：点击标题展开/收起；选中子项后子菜单保持展开
