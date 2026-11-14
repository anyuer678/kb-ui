<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'KbPopselect' })

export interface PopselectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface PopselectProps {
  modelValue?: string | number
  options: PopselectOption[]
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
  props.options.reduce<number[]>((acc, o, i) => (o.disabled ? acc : (acc.push(i), acc)), []),
)

const activeOptionId = computed(() =>
  open.value && activeIndex.value >= 0 ? `${panelId}-opt-${activeIndex.value}` : undefined,
)

function scrollActiveIntoView(): void {
  const el = document.getElementById(activeOptionId.value ?? '')
  el?.scrollIntoView?.({ block: 'nearest' })
}

function openPanel(): void {
  if (props.disabled) return
  open.value = true
  const selIdx = props.options.findIndex((o) => o.value === props.modelValue)
  activeIndex.value = selIdx >= 0 && !props.options[selIdx].disabled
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
  } while (idx >= 0 && idx < props.options.length && props.options[idx].disabled)
  if (idx >= 0 && idx < props.options.length) {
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
  const option = props.options[activeIndex.value]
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
      :ref="(el) => { panelEl = el as HTMLElement | null }"
      :id="panelId"
      class="kb-popselect__panel"
      role="listbox"
      :style="panelWidth ? { width: panelWidth + 'px' } : undefined"
    >
      <div
        v-for="(option, i) in options"
        :id="`${panelId}-opt-${i}`"
        :key="option.value"
        class="kb-popselect__option"
        :class="{
          'kb-popselect__option--active': i === activeIndex,
          'kb-popselect__option--selected': option.value === modelValue,
          'kb-popselect__option--disabled': option.disabled,
        }"
        role="option"
        :aria-selected="option.value === modelValue"
        :aria-disabled="option.disabled || undefined"
        @click.stop="selectOption(option)"
      >
        {{ option.label }}
      </div>
    </div>
  </Teleport>
</template>
