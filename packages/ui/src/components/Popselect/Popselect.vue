<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'KbPopselect' })

export interface PopselectOption {
  label: string
  value: string | number
  disabled?: boolean
}

/** 分组项（与 Select 的分组模型一致）：label 为组标题，options 为组内选项 */
export interface PopselectOptionGroup {
  label: string
  options: PopselectOption[]
}

export type PopselectItem = PopselectOption | PopselectOptionGroup

export interface PopselectProps {
  modelValue?: string | number
  options: PopselectItem[]
  disabled?: boolean
  /** 面板宽度（px），默认随内容 */
  panelWidth?: number
}

const props = withDefaults(defineProps<PopselectProps>(), {
  modelValue: undefined,
  disabled: false,
  panelWidth: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [value: string | number]
}>()

const open = ref(false)
const triggerEl = ref<HTMLElement | null>(null)
const panelEl = ref<HTMLElement | null>(null)
const panelId = `kb-popselect-${Math.random().toString(36).slice(2, 8)}`
const activeIndex = ref(-1)

const enabledIndexes = computed(() =>
  flatOptions.value.reduce<number[]>((acc, o, i) => (o.disabled ? acc : (acc.push(i), acc)), []),
)

const activeOptionId = computed(() =>
  open.value && activeIndex.value >= 0 ? `${panelId}-opt-${activeIndex.value}` : undefined,
)

function isGroup(item: PopselectItem): item is PopselectOptionGroup {
  return 'options' in item && Array.isArray((item as PopselectOptionGroup).options)
}

/** 扁平化：分组项展开为顺序选项，键盘导航/aria 索引基于扁平列表 */
const flatOptions = computed<PopselectOption[]>(() =>
  props.options.flatMap((it) => (isGroup(it) ? it.options : [it])),
)

interface GroupSpan {
  label: string | null
  start: number
  count: number
}

/** 渲染分段：连续散选项并入无标题段，分组各自成段 */
const groupSpans = computed<GroupSpan[]>(() => {
  const spans: GroupSpan[] = []
  let start = 0
  for (const it of props.options) {
    if (isGroup(it)) {
      if (it.options.length) spans.push({ label: it.label, start, count: it.options.length })
      start += it.options.length
    } else {
      const last = spans[spans.length - 1]
      if (last && last.label === null) last.count++
      else spans.push({ label: null, start, count: 1 })
      start++
    }
  }
  return spans
})

function scrollActiveIntoView(): void {
  const el = document.getElementById(activeOptionId.value ?? '')
  el?.scrollIntoView?.({ block: 'nearest' })
}

function openPanel(): void {
  if (props.disabled) return
  open.value = true
  const selIdx = flatOptions.value.findIndex((o) => o.value === props.modelValue)
  activeIndex.value = selIdx >= 0 && !flatOptions.value[selIdx].disabled
    ? selIdx
    : enabledIndexes.value[0] ?? -1
  scrollActiveIntoView()
}

function closePanel(): void {
  open.value = false
  activeIndex.value = -1
}

function toggle(): void {
  if (open.value) closePanel()
  else openPanel()
}

function moveActive(delta: 1 | -1): void {
  const enabled = enabledIndexes.value
  if (!enabled.length) return
  let idx = activeIndex.value
  do {
    idx += delta
  } while (idx >= 0 && idx < flatOptions.value.length && flatOptions.value[idx].disabled)
  if (idx >= 0 && idx < flatOptions.value.length) {
    activeIndex.value = idx
    scrollActiveIntoView()
  }
}

function moveEdge(last: boolean): void {
  const enabled = enabledIndexes.value
  if (!enabled.length) return
  activeIndex.value = last ? enabled[enabled.length - 1] : enabled[0]
  scrollActiveIntoView()
}

function commitActive(): void {
  const option = flatOptions.value[activeIndex.value]
  if (option) selectOption(option)
}

function selectOption(option: PopselectOption): void {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
  closePanel()
}

function handleKeydown(event: KeyboardEvent): void {
  if (props.disabled) return
  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      if (open.value) commitActive()
      else openPanel()
      break
    case 'ArrowDown':
      event.preventDefault()
      if (open.value) moveActive(1)
      else openPanel()
      break
    case 'ArrowUp':
      event.preventDefault()
      if (open.value) moveActive(-1)
      else openPanel()
      break
    case 'Home':
      event.preventDefault()
      if (open.value) moveEdge(false)
      break
    case 'End':
      event.preventDefault()
      if (open.value) moveEdge(true)
      break
    case 'Escape':
      event.preventDefault()
      closePanel()
      break
    case 'Tab':
      closePanel()
      break
  }
}

function handleDocumentClick(event: MouseEvent): void {
  // 面板在 body 下（Teleport）；触发器与面板内部的点击都不关闭
  const target = event.target as Node
  if (triggerEl.value?.contains(target)) return
  if (panelEl.value?.contains(target)) return
  closePanel()
}

onMounted(() => document.addEventListener('click', handleDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', handleDocumentClick))
</script>

<template>
  <div
    ref="triggerEl"
    class="kb-popselect"
    :class="{ 'kb-popselect--open': open, 'kb-popselect--disabled': disabled }"
    tabindex="0"
    role="combobox"
    aria-haspopup="listbox"
    :aria-expanded="open"
    :aria-controls="panelId"
    :aria-activedescendant="activeOptionId"
    @click="toggle"
    @keydown="handleKeydown"
  >
    <slot />
  </div>
  <Teleport to="body">
    <div
      v-if="open"
      :id="panelId"
      :ref="(el) => { panelEl = el as HTMLElement | null }"
      class="kb-popselect__panel"
      role="listbox"
      :style="panelWidth ? { width: panelWidth + 'px' } : undefined"
    >
      <template v-for="span in groupSpans" :key="span.label ?? `plain-${span.start}`">
        <div v-if="span.label" class="kb-popselect__group" role="presentation">{{ span.label }}</div>
        <div
          v-for="n in span.count"
          :id="`${panelId}-opt-${span.start + n - 1}`"
          :key="flatOptions[span.start + n - 1].value"
          class="kb-popselect__option"
          :class="{
            'kb-popselect__option--active': span.start + n - 1 === activeIndex,
            'kb-popselect__option--selected': flatOptions[span.start + n - 1].value === modelValue,
            'kb-popselect__option--disabled': flatOptions[span.start + n - 1].disabled,
          }"
          role="option"
          :aria-selected="flatOptions[span.start + n - 1].value === modelValue"
          :aria-disabled="flatOptions[span.start + n - 1].disabled || undefined"
          @click.stop="selectOption(flatOptions[span.start + n - 1])"
        >
          {{ flatOptions[span.start + n - 1].label }}
        </div>
      </template>
    </div>
  </Teleport>
</template>
