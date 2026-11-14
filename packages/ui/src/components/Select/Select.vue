<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'KbSelect' })

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

/** 分组项（optgroup 等价能力，issue #70）：label 为组标题，options 为组内选项 */
export interface SelectOptionGroup {
  label: string
  options: SelectOption[]
}

export type SelectItem = SelectOption | SelectOptionGroup

export interface SelectProps {
  modelValue?: string | number
  options: SelectItem[]
  placeholder?: string
  disabled?: boolean
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<SelectProps>(), {
  modelValue: undefined,
  placeholder: '',
  disabled: false,
  size: 'medium',
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  change: [value: string | number]
}>()

const open = ref(false)
const triggerEl = ref<HTMLDivElement | null>(null)
const panelId = `kb-select-${Math.random().toString(36).slice(2, 8)}`
const activeIndex = ref(-1)

const selectedLabel = computed(
  () => flatOptions.value.find((o) => o.value === props.modelValue)?.label ?? '',
)

const enabledIndexes = computed(() =>
  flatOptions.value.reduce<number[]>((acc, o, i) => (o.disabled ? acc : (acc.push(i), acc)), []),
)

/** 扁平化：分组项展开为顺序选项，键盘导航/aria 索引全部基于扁平列表 */
const flatOptions = computed<SelectOption[]>(() =>
  props.options.flatMap((it) => (isGroup(it) ? it.options : [it])),
)

interface GroupSpan {
  label: string | null // null = 无标题的散选项段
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

const activeOptionId = computed(() =>
  open.value && activeIndex.value >= 0 ? `${panelId}-opt-${activeIndex.value}` : undefined,
)

const classes = computed(() => [
  'kb-select',
  `kb-select--${props.size}`,
  {
    'kb-select--open': open.value,
    'kb-select--disabled': props.disabled,
  },
])

function scrollActiveIntoView(): void {
  void nextTick(() => {
    const el = document.getElementById(activeOptionId.value ?? '')
    el?.scrollIntoView?.({ block: 'nearest' })
  })
}

function isGroup(item: SelectItem): item is SelectOptionGroup {
  return 'options' in item && Array.isArray((item as SelectOptionGroup).options)
}

function openPanel(focus: 'first' | 'selected'): void {
  open.value = true
  const selIdx = flatOptions.value.findIndex((o) => o.value === props.modelValue)
  if (focus === 'selected' && selIdx >= 0 && !flatOptions.value[selIdx].disabled) {
    activeIndex.value = selIdx
  } else {
    activeIndex.value = enabledIndexes.value[0] ?? -1
  }
  scrollActiveIntoView()
}

function closePanel(): void {
  open.value = false
  activeIndex.value = -1
}

function toggle() {
  if (props.disabled) return
  if (open.value) {
    closePanel()
  } else {
    openPanel('selected')
  }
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

function handleKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  switch (event.key) {
    case 'Enter':
    case ' ':
      event.preventDefault()
      if (open.value) {
        commitActive()
      } else {
        openPanel('selected')
      }
      break
    case 'ArrowDown':
      event.preventDefault()
      if (open.value) {
        moveActive(1)
      } else {
        openPanel('selected')
      }
      break
    case 'ArrowUp':
      event.preventDefault()
      if (open.value) {
        moveActive(-1)
      } else {
        openPanel('selected')
      }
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

function selectOption(option: SelectOption) {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
  closePanel()
}

function handleOutsideClick(event: MouseEvent) {
  if (triggerEl.value && !triggerEl.value.contains(event.target as Node)) {
    closePanel()
  }
}

onMounted(() => document.addEventListener('click', handleOutsideClick))
onBeforeUnmount(() => document.removeEventListener('click', handleOutsideClick))
</script>

<template>
  <div ref="triggerEl" :class="classes">
    <div
      class="kb-select__trigger"
      role="combobox"
      tabindex="0"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="panelId"
      :aria-activedescendant="activeOptionId"
      @click="toggle"
      @keydown="handleKeydown"
    >
      <span class="kb-select__value" :class="{ 'kb-select__placeholder': !selectedLabel }">
        {{ selectedLabel || placeholder }}
      </span>
      <span class="kb-select__arrow" aria-hidden="true">▾</span>
    </div>
    <div v-if="open" :id="panelId" class="kb-select__panel" role="listbox">
      <template v-for="span in groupSpans" :key="span.label ?? `plain-${span.start}`">
        <div v-if="span.label" class="kb-select__group" role="presentation">{{ span.label }}</div>
        <div
          v-for="n in span.count"
          :id="`${panelId}-opt-${span.start + n - 1}`"
          :key="flatOptions[span.start + n - 1].value"
          class="kb-select__option"
          :class="{
            'kb-select__option--active': span.start + n - 1 === activeIndex,
            'kb-select__option--selected': flatOptions[span.start + n - 1].value === modelValue,
            'kb-select__option--disabled': flatOptions[span.start + n - 1].disabled,
          }"
          role="option"
          :aria-selected="flatOptions[span.start + n - 1].value === modelValue"
          :aria-disabled="flatOptions[span.start + n - 1].disabled || undefined"
          @click="selectOption(flatOptions[span.start + n - 1])"
        >
          {{ flatOptions[span.start + n - 1].label }}
        </div>
      </template>
    </div>
  </div>
</template>
