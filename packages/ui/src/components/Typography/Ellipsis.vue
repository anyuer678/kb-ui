<script setup lang="ts">
import { computed } from 'vue'
import type { CSSProperties } from 'vue'

defineOptions({ name: 'KbEllipsis' })

export interface EllipsisProps {
  /** 直接传文本（与默认插槽二选一，同时给出时 title 取 content） */
  content?: string
  /** 最大行数，≥1；1 为单行截断 */
  lines?: number
  /** 截断时是否把全文放进原生 title 提示 */
  tooltip?: boolean
}

const props = withDefaults(defineProps<EllipsisProps>(), {
  content: undefined,
  lines: 1,
  tooltip: true,
})

const slots = defineSlots<{ default?: () => unknown }>()

/** 提取插槽纯文本（title 用）；无插槽文本时回退 content */
const slotText = computed(() => {
  let out = ''
  const walk = (items: unknown[]): void => {
    for (const n of items) {
      const vnode = n as { __v_isVNode?: boolean; children?: unknown }
      if (!vnode || !vnode.__v_isVNode) continue
      if (typeof vnode.children === 'string') out += vnode.children
      else if (Array.isArray(vnode.children)) walk(vnode.children)
    }
  }
  walk((slots.default?.() ?? []) as unknown[])
  return out
})

const fullText = computed(() => props.content ?? slotText.value)

const lines = computed(() => Math.max(1, Math.floor(props.lines)))

const style = computed<CSSProperties>(() => {
  if (lines.value === 1) {
    return {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    }
  }
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: String(lines.value),
    overflow: 'hidden',
  }
})
</script>

<template>
  <span class="kb-ellipsis" :style="style" :title="tooltip ? fullText : undefined">
    <slot>{{ content }}</slot>
  </span>
</template>
