<script setup lang="ts">
import { computed, ref } from 'vue'

defineOptions({ name: 'KbTitle' })

export interface TitleProps {
  /** 标题级别，渲染对应 h1–h6 */
  level?: 1 | 2 | 3 | 4 | 5 | 6
  /** 显示复制按钮，点击复制全文到剪贴板 */
  copyable?: boolean
}

const props = withDefaults(defineProps<TitleProps>(), {
  level: 1,
  copyable: false,
})

const slots = defineSlots<{ default?: () => unknown }>()

const tag = computed(() => `h${props.level}` as const)

/** 从默认插槽提取纯文本（供复制用） */
const text = computed(() => {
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

const copied = ref(false)

async function copy(): Promise<void> {
  try {
    await navigator.clipboard?.writeText(text.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    /* 剪贴板不可用时静默（无权限/非安全上下文） */
  }
}
</script>

<template>
  <component :is="tag" class="kb-title" :class="`kb-title--${level}`">
    <slot />
    <button
      v-if="copyable"
      class="kb-title__copy"
      type="button"
      :aria-label="copied ? 'copied' : 'copy'"
      @click="copy"
    >
      {{ copied ? '✓' : '⧉' }}
    </button>
  </component>
</template>
