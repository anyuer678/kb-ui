<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'KbScrollbar' })

export interface ScrollbarProps {
  /** 容器高度（px），不传则由内容或外部样式决定 */
  height?: number
  /** 滚离交互后自动隐藏的延时（ms），0 表示常显 */
  autoHide?: number
}

const props = withDefaults(defineProps<ScrollbarProps>(), {
  height: undefined,
  autoHide: 800,
})

const wrapEl = ref<HTMLElement | null>(null)
const visible = ref(true)
const geometry = ref({ thumbH: 0, thumbY: 0, hasScroll: false })

let hideTimer: ReturnType<typeof setTimeout> | null = null
let drag: { startY: number; startScroll: number } | null = null

function update(): void {
  const el = wrapEl.value
  if (!el) return
  const sh = el.scrollHeight
  const ch = el.clientHeight
  const st = el.scrollTop
  if (sh <= ch || ch <= 0) {
    geometry.value = { thumbH: 0, thumbY: 0, hasScroll: false }
    visible.value = false
    return
  }
  const track = ch
  const thumbH = Math.max(20, Math.floor(track * (ch / sh)))
  const scrollable = sh - ch
  const thumbY = Math.floor(((track - thumbH) * st) / Math.max(1, scrollable))
  geometry.value = { thumbH, thumbY, hasScroll: true }
}

function reveal(): void {
  visible.value = true
  if (hideTimer) clearTimeout(hideTimer)
  if (props.autoHide > 0) {
    hideTimer = setTimeout(() => {
      if (!drag) visible.value = false
    }, props.autoHide)
  }
}

function onScroll(): void {
  update()
  reveal()
}

function onThumbDown(event: MouseEvent): void {
  if (props.autoHide !== 0) visible.value = true
  drag = { startY: event.clientY, startScroll: wrapEl.value?.scrollTop ?? 0 }
  document.addEventListener('mousemove', onDragMove)
  document.addEventListener('mouseup', onDragEnd)
  event.preventDefault()
}

function onDragMove(event: MouseEvent): void {
  if (!drag || !wrapEl.value) return
  const sh = wrapEl.value.scrollHeight
  const ch = wrapEl.value.clientHeight
  const scrollable = sh - ch
  const thumbH = geometry.value.thumbH || 20
  const dy = event.clientY - drag.startY
  const scrollableTrack = Math.max(1, ch - thumbH)
  wrapEl.value.scrollTop = Math.round(drag.startScroll + (dy / scrollableTrack) * scrollable)
  update()
}

function onDragEnd(): void {
  drag = null
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
}

function onTrackDown(event: MouseEvent): void {
  if (event.target !== event.currentTarget) return
  const el = wrapEl.value
  if (!el) return
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const below = event.clientY > rect.top + geometry.value.thumbY
  const page = el.clientHeight
  el.scrollTop = Math.max(0, Math.min(el.scrollHeight, el.scrollTop + (below ? page : -page)))
  update()
  reveal()
}

onMounted(() => {
  update()
  reveal()
})

onBeforeUnmount(() => {
  if (hideTimer) clearTimeout(hideTimer)
  onDragEnd()
})

defineExpose({ update, reveal })
</script>

<template>
  <div class="kb-scrollbar" :style="height ? { height: height + 'px' } : undefined">
    <div ref="wrapEl" class="kb-scrollbar__view" @scroll="onScroll" @mouseenter="reveal">
      <slot />
    </div>
    <div
      v-show="visible && geometry.hasScroll"
      class="kb-scrollbar__track"
      @mousedown="onTrackDown"
    >
      <div
        class="kb-scrollbar__thumb"
        :style="{
          height: geometry.thumbH + 'px',
          transform: `translateY(${geometry.thumbY}px)`,
        }"
        @mousedown="onThumbDown"
      ></div>
    </div>
  </div>
</template>
