<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'KbScrollbar' })

export interface ScrollbarProps {
  /** 滚动方向 */
  orientation?: 'vertical' | 'horizontal'
  /** 容器高度（vertical 时）；不传则由内容或外部样式决定 */
  height?: number
  /** 滚动停止后自动隐藏轨道的延时（ms），0 表示常显 */
  autoHide?: number
  /** thumb 最小尺寸（px） */
  thumbMinSize?: number
}

const props = withDefaults(defineProps<ScrollbarProps>(), {
  orientation: 'vertical',
  height: undefined,
  autoHide: 800,
  thumbMinSize: 20,
})

const viewEl = ref<HTMLElement | null>(null)
const visible = ref(true)
const thumbStyle = ref<{ height: string; transform: string }>({
  height: '0px',
  transform: 'translateY(0px)',
})

let hideTimer: ReturnType<typeof setTimeout> | null = null
let drag: { startCoord: number; startScroll: number } | null = null

const isVertical = (): boolean => props.orientation === 'vertical'

/** 读当前轴几何：{ 总量, 视口, 已滚 }；jsdom 等无布局环境安全退化 */
function metrics(): { total: number; view: number; pos: number } {
  const el = viewEl.value
  if (!el) return { total: 0, view: 0, pos: 0 }
  return isVertical()
    ? { total: el.scrollHeight, view: el.clientHeight, pos: el.scrollTop }
    : { total: el.scrollWidth, view: el.clientWidth, pos: el.scrollLeft }
}

function setPos(el: HTMLElement, pos: number): void {
  if (isVertical()) el.scrollTop = pos
  else el.scrollLeft = pos
}

function thumbSize(view: number, total: number): number {
  return Math.max(props.thumbMinSize, Math.floor(view * (view / Math.max(1, total))))
}

/** 刷新 thumb 尺寸与位移；无溢出时隐藏 */
function update(): void {
  const { total, view, pos } = metrics()
  if (total <= view || view <= 0) {
    visible.value = false
    thumbStyle.value = isVertical()
      ? { height: '0px', transform: 'translateY(0px)' }
      : { height: '0px', transform: 'translateX(0px)' }
    return
  }
  const thumb = thumbSize(view, total)
  const scrollable = total - view
  const offset = Math.floor(((view - thumb) * pos) / Math.max(1, scrollable))
  thumbStyle.value = isVertical()
    ? { height: `${thumb}px`, transform: `translateY(${offset}px)` }
    : { height: `${thumb}px`, transform: `translateX(${offset}px)` }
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
  const el = viewEl.value
  if (el) {
    drag = {
      startCoord: isVertical() ? event.clientY : event.clientX,
      startScroll: isVertical() ? el.scrollTop : el.scrollLeft,
    }
    document.addEventListener('mousemove', onDragMove)
    document.addEventListener('mouseup', onDragEnd)
  }
  event.preventDefault()
}

function onDragMove(event: MouseEvent): void {
  const el = viewEl.value
  if (!drag || !el) return
  const { total, view } = metrics()
  const scrollable = total - view
  const thumb = thumbSize(view, total)
  const movableTrack = Math.max(1, view - thumb)
  const coord = isVertical() ? event.clientY : event.clientX
  const d = coord - drag.startCoord
  setPos(el, Math.round(drag.startScroll + (d / movableTrack) * scrollable))
  update()
}

function onDragEnd(): void {
  drag = null
  document.removeEventListener('mousemove', onDragMove)
  document.removeEventListener('mouseup', onDragEnd)
}

function onTrackDown(event: MouseEvent): void {
  // 点击轨道空白：按可视尺寸翻页
  if (event.target !== event.currentTarget) return
  const el = viewEl.value
  if (!el) return
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const vertical = isVertical()
  const coord = vertical ? event.clientY : event.clientX
  const origin = vertical ? rect.top : rect.left
  const page = vertical ? el.clientHeight : el.clientWidth
  const current = vertical ? el.scrollTop : el.scrollLeft
  const total = vertical ? el.scrollHeight : el.scrollWidth
  const below = coord > origin + (thumbStyle.value.transform.includes('translate') ? thumbOffset() : 0)
  setPos(el, Math.max(0, Math.min(total, current + (below ? page : -page))))
  update()
  reveal()
}

function thumbOffset(): number {
  const m = /translate[XY]\((-?\d+)px\)/.exec(thumbStyle.value.transform)
  return m ? Number(m[1]) : 0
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
  <div
    class="kb-scrollbar"
    :class="`kb-scrollbar--${orientation}`"
    :style="height && orientation === 'vertical' ? { height: height + 'px' } : undefined"
  >
    <div ref="viewEl" class="kb-scrollbar__view" @scroll="onScroll" @mouseenter="reveal">
      <slot />
    </div>
    <div
      v-show="visible"
      class="kb-scrollbar__track"
      @mousedown="onTrackDown"
    >
      <div
        class="kb-scrollbar__thumb"
        :style="thumbStyle"
        @mousedown="onThumbDown"
      ></div>
    </div>
  </div>
</template>
