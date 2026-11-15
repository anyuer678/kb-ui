<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'KbText' })

export interface TextProps {
  /** 语义色 */
  type?: 'secondary' | 'success' | 'warning' | 'danger'
  strong?: boolean
  italic?: boolean
  underline?: boolean
  /** 删除线（渲染 <del>）；命名避开 JS 保留字 delete */
  strikethrough?: boolean
  /** 高亮标记（渲染 <mark>） */
  mark?: boolean
  /** 行内代码（渲染 <code>，优先级高于 mark/strikethrough） */
  code?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<TextProps>(), {
  type: undefined,
  strong: false,
  italic: false,
  underline: false,
  delete: false,
  mark: false,
  code: false,
  disabled: false,
})

const classes = computed(() => [
  'kb-text',
  {
    [`kb-text--${props.type}`]: !!props.type,
    'kb-text--strong': props.strong,
    'kb-text--italic': props.italic,
    'kb-text--underline': props.underline,
    'kb-text--disabled': props.disabled,
  },
])
</script>

<template>
  <span :class="classes">
    <code v-if="code" class="kb-text__code"><slot /></code>
    <mark v-else-if="mark" class="kb-text__mark"><slot /></mark>
    <del v-else-if="strikethrough" class="kb-text__del"><slot /></del>
    <slot v-else />
  </span>
</template>
