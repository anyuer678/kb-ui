import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import KbText from '../Text.vue'
import KbTitle from '../Title.vue'
import KbEllipsis from '../Ellipsis.vue'

describe('KbText', () => {
  it('渲染默认 span 与插槽内容', () => {
    const wrapper = mount(KbText, { slots: { default: '正文' } })
    expect(wrapper.find('span.kb-text').text()).toBe('正文')
  })

  it('type 语义色与修饰类', () => {
    const wrapper = mount(KbText, {
      props: { type: 'danger', strong: true, italic: true, underline: true },
      slots: { default: 'x' },
    })
    const cls = wrapper.find('span.kb-text').classes()
    expect(cls).toContain('kb-text--danger')
    expect(cls).toContain('kb-text--strong')
    expect(cls).toContain('kb-text--italic')
    expect(cls).toContain('kb-text--underline')
  })

  it('code 优先渲染 <code>', () => {
    const wrapper = mount(KbText, { props: { code: true, mark: true }, slots: { default: 'v' } })
    expect(wrapper.find('code.kb-text__code').exists()).toBe(true)
    expect(wrapper.find('mark').exists()).toBe(false)
  })

  it('mark 渲染 <mark>、delete 渲染 <del>', () => {
    expect(mount(KbText, { props: { mark: true }, slots: { default: 'm' } }).find('mark').exists()).toBe(true)
    expect(mount(KbText, { props: { strikethrough: true }, slots: { default: 'd' } }).find('del').exists()).toBe(true)
  })

  it('disabled 带类', () => {
    const wrapper = mount(KbText, { props: { disabled: true }, slots: { default: 'x' } })
    expect(wrapper.find('.kb-text--disabled').exists()).toBe(true)
  })
})

describe('KbTitle', () => {
  it('level 渲染对应标题标签', () => {
    expect(mount(KbTitle, { props: { level: 3 }, slots: { default: 'T' } }).find('h3.kb-title').exists()).toBe(true)
    expect(mount(KbTitle, { slots: { default: 'T' } }).find('h1.kb-title').exists()).toBe(true)
  })

  it('copyable 点击复制全文到剪贴板', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })
    const wrapper = mount(KbTitle, {
      props: { level: 2, copyable: true },
      slots: { default: '复制我' },
    })
    await wrapper.find('.kb-title__copy').trigger('click')
    expect(writeText).toHaveBeenCalledWith('复制我')
    expect(wrapper.find('.kb-title__copy').text()).toBe('✓')
  })

  it('无 copyable 不渲染复制按钮', () => {
    expect(mount(KbTitle, { slots: { default: 'T' } }).find('.kb-title__copy').exists()).toBe(false)
  })
})

describe('KbEllipsis', () => {
  it('单行截断样式与 title 提示', () => {
    const wrapper = mount(KbEllipsis, { props: { content: '很长的一句话' } })
    const el = wrapper.find('.kb-ellipsis')
    expect(el.attributes('title')).toBe('很长的一句话')
    expect(el.attributes('style')).toContain('text-overflow')
  })

  it('lines>1 使用 line-clamp', () => {
    const wrapper = mount(KbEllipsis, { props: { content: 'x', lines: 3 } })
    expect(wrapper.find('.kb-ellipsis').attributes('style')).toContain('-webkit-line-clamp')
  })

  it('tooltip=false 不输出 title', () => {
    const wrapper = mount(KbEllipsis, { props: { content: 'x', tooltip: false } })
    expect(wrapper.find('.kb-ellipsis').attributes('title')).toBeUndefined()
  })

  it('插槽文本作为 title（content 缺省时）', () => {
    const wrapper = mount(KbEllipsis, { slots: { default: '插槽全文' } })
    expect(wrapper.find('.kb-ellipsis').attributes('title')).toBe('插槽全文')
  })
})
