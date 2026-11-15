import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import KbScrollbar from '../Scrollbar.vue'

/** jsdom 无布局：几何值全部在测试中模拟 */
function mockGeom(el: HTMLElement, sh: number, ch: number, st = 0) {
  Object.defineProperty(el, 'scrollHeight', { value: sh, configurable: true })
  Object.defineProperty(el, 'clientHeight', { value: ch, configurable: true })
  const state = { scrollTop: st }
  Object.defineProperty(el, 'scrollTop', {
    get: () => state.scrollTop,
    set: (v) => { state.scrollTop = v },
    configurable: true,
  })
  return state
}

describe('KbScrollbar', () => {
  it('有滚动时渲染 thumb，尺寸按比例且最小 20px', async () => {
    const wrapper = mount(KbScrollbar, { props: { height: 100 } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    mockGeom(view, 1000, 100) // 比例 0.1 → thumb 100×0.1=10 → 收敛到 20
    await wrapper.vm.update()
    await nextTick()
    const thumb = wrapper.find('.kb-scrollbar__thumb')
    expect(thumb.isVisible()).toBe(true)
    expect(thumb.attributes('style')).toContain('height: 20px')
    wrapper.unmount()
  })

  it('无滚动时隐藏 thumb', async () => {
    const wrapper = mount(KbScrollbar, { props: { height: 100 } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    mockGeom(view, 80, 100)
    await wrapper.vm.update()
    await nextTick()
    expect(wrapper.find('.kb-scrollbar__thumb').isVisible()).toBe(false)
    wrapper.unmount()
  })

  it('滚动位置映射到 thumb 平移', async () => {
    const wrapper = mount(KbScrollbar, { props: { height: 100, autoHide: 0 } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    const state = mockGeom(view, 1000, 100, 0)
    await wrapper.vm.update()
    await nextTick()
    // thumb 高 20（收敛），轨道 100 → 可平移 80；滚动 450/900 → 平移 40
    state.scrollTop = 450
    await wrapper.vm.update()
    await nextTick()
    expect(wrapper.find('.kb-scrollbar__thumb').attributes('style')).toContain('translateY(40px)')
    wrapper.unmount()
  })

  it('拖拽 thumb 按比例写回 scrollTop', async () => {
    const wrapper = mount(KbScrollbar, { props: { height: 100, autoHide: 0 } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    const state = mockGeom(view, 1000, 100, 0)
    await wrapper.vm.update()
    await nextTick()
    await wrapper.find('.kb-scrollbar__thumb').trigger('mousedown', { clientY: 0 })
    // thumb 高 20、轨道 100：dy=+80 → 滚动 (80/80)*900 = 900（到底）
    await document.dispatchEvent(new MouseEvent('mousemove', { clientY: 80 }))
    await nextTick()
    expect(state.scrollTop).toBe(900)
    await document.dispatchEvent(new MouseEvent('mouseup'))
    wrapper.unmount()
  })

  it('autoHide 到时后隐藏（非拖拽中）', async () => {
    vi.useFakeTimers()
    const wrapper = mount(KbScrollbar, { props: { height: 100, autoHide: 50 } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    mockGeom(view, 1000, 100)
    await wrapper.vm.update()
    await nextTick()
    vi.advanceTimersByTime(60)
    await nextTick()
    expect(wrapper.find('.kb-scrollbar__thumb').isVisible()).toBe(false)
    vi.useRealTimers()
    wrapper.unmount()
  })
})

describe('KbScrollbar 横向模式', () => {
  const HGeom = (el: HTMLElement, sw: number, cw: number, sl = 0) => {
    Object.defineProperty(el, 'scrollWidth', { value: sw, configurable: true })
    Object.defineProperty(el, 'clientWidth', { value: cw, configurable: true })
    const state = { scrollLeft: sl }
    Object.defineProperty(el, 'scrollLeft', {
      get: () => state.scrollLeft,
      set: (v) => { state.scrollLeft = v },
      configurable: true,
    })
    return state
  }

  it('横向：有溢出时渲染 thumb（宽度按比例）', async () => {
    const wrapper = mount(KbScrollbar, { props: { orientation: 'horizontal' } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    HGeom(view, 1000, 100)
    await wrapper.vm.update()
    await nextTick()
    const thumb = wrapper.find('.kb-scrollbar__thumb')
    expect(thumb.isVisible()).toBe(true)
    expect(thumb.attributes('style')).toContain('height: 20px') // thumb 最小尺寸
    wrapper.unmount()
  })

  it('横向：拖拽按比例写回 scrollLeft', async () => {
    const wrapper = mount(KbScrollbar, {
      props: { orientation: 'horizontal', autoHide: 0 },
      attachTo: document.body,
    })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    const state = HGeom(view, 1000, 100, 0)
    await wrapper.vm.update()
    await nextTick()
    await wrapper.find('.kb-scrollbar__thumb').trigger('mousedown', { clientX: 0 })
    await document.dispatchEvent(new MouseEvent('mousemove', { clientX: 80 }))
    await nextTick()
    expect(state.scrollLeft).toBe(900)
    await document.dispatchEvent(new MouseEvent('mouseup'))
    wrapper.unmount()
  })

  it('横向：无横向溢出时隐藏', async () => {
    const wrapper = mount(KbScrollbar, { props: { orientation: 'horizontal' } })
    const view = wrapper.find('.kb-scrollbar__view').element as HTMLElement
    HGeom(view, 80, 100)
    await wrapper.vm.update()
    await nextTick()
    expect(wrapper.find('.kb-scrollbar__thumb').isVisible()).toBe(false)
    wrapper.unmount()
  })
})
