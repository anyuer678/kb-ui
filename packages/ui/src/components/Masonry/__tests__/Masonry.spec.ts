import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import KbMasonry from '../Masonry.vue'

describe('KbMasonry', () => {
  it('渲染插槽内容', () => {
    const wrapper = mount(KbMasonry, {
      slots: { default: '<div class="card">A</div><div class="card">B</div>' },
    })
    expect(wrapper.findAll('.card')).toHaveLength(2)
  })

  it('默认 3 列、16px 间距', () => {
    const wrapper = mount(KbMasonry)
    const style = wrapper.find('.kb-masonry').attributes('style')
    expect(style).toContain('column-count: 3')
    expect(style).toContain('column-gap: 16px')
  })

  it('列数与间距可配置，列数最小收敛为 1', () => {
    const wrapper = mount(KbMasonry, { props: { columns: 5, gap: 8 } })
    const style = wrapper.find('.kb-masonry').attributes('style')
    expect(style).toContain('column-count: 5')
    expect(style).toContain('column-gap: 8px')
    const clamped = mount(KbMasonry, { props: { columns: 0 } })
    expect(clamped.find('.kb-masonry').attributes('style')).toContain('column-count: 1')
  })

  it('样式表为子项提供 break-inside 防跨列断裂', () => {
    // style.css 属于构建产物断言：直接读源文件确认规则存在
    const css = readStyle()
    expect(css).toContain('break-inside: avoid')
    expect(css).toContain('.kb-masonry > *')
  })
})

function readStyle(): string {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const fs = require('node:fs') as typeof import('node:fs')
  const path = require('node:path') as typeof import('node:path')
  return fs.readFileSync(path.resolve(__dirname, '../style.css'), 'utf-8')
}
