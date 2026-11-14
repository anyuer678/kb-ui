# InputOTP 验证码输入

分格验证码输入：自动前进、退格回删、整段粘贴分发、填满触发 complete。

## 基础用法

```vue
<template>
  <KbInputOTP v-model="code" :length="6" @complete="submit" />
</template>
<script setup>
import { ref } from 'vue'
const code = ref('')
const submit = (v) => console.log('验证码填满：', v)
</script>
```

<KbInputOTP :length="6"></KbInputOTP>

## 遮盖模式

<KbInputOTP :length="4" mask></KbInputOTP>

## API

| 属性 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `modelValue` | `string` | `''` | 当前值（长度 ≤ length；未接 v-model 时组件内部自行累积） |
| `length` | `number` | `6` | 格数 |
| `disabled` | `boolean` | `false` | 禁用 |
| `mask` | `boolean` | `false` | 遮盖显示（•） |
| `placeholder` | `string` | `''` | 空格占位 |

### 事件

| 事件 | 参数 | 说明 |
|---|---|---|
| `update:modelValue` | `string` | 值变化 |
| `change` | `string` | 值变化 |
| `complete` | `string` | 填满 length 位时触发 |

## 键盘与粘贴

- 输入自动前进到下一格；Backspace 删除当前格（空格则删值末位并回退）；←/→ 移动焦点
- 粘贴整段验证码自动分发到各格（`autocomplete="one-time-code"` 支持短信验证码自动填充）
