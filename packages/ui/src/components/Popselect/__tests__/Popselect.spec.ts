import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import KbPopselect from '../Popselect.vue'

const options = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '不可选', value: 'x', disabled: true },
]

/** 面板经 Teleport 挂在 body 下，用 document 查询 */
const panelOptions = () => Array.from(document.querySelectorAll('.kb-popselect__option'))

describe('KbPopselect', () => {
  it('点击触发器展开面板（Teleport 到 body）', async () => {
    const wrapper = mount(KbPopselect, { props: { options } })
    expect(document.querySelectorAll('.kb-popselect__panel')).toHaveLength(0)
    await wrapper.find('.kb-popselect').trigger('click')
    expect(panelOptions()).toHaveLength(3)
    wrapper.unmount()
  })

  it('点击选项上抛并关闭面板', async () => {
    const wrapper = mount(KbPopselect, { props: { options } })
    await wrapper.find('.kb-popselect').trigger('click')
    await panelOptions()[1].dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['banana'])
    expect(document.querySelectorAll('.kb-popselect__panel')).toHaveLength(0)
    wrapper.unmount()
  })

  it('disabled 选项不触发', async () => {
    const wrapper = mount(KbPopselect, { props: { options } })
    await wrapper.find('.kb-popselect').trigger('click')
    await panelOptions()[2].dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  it('键盘 ArrowDown 高亮 + Enter 选中', async () => {
    const wrapper = mount(KbPopselect, { props: { options } })
    const trigger = wrapper.find('.kb-popselect')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['apple'])
    wrapper.unmount()
  })

  it('键盘跳过 disabled 项', async () => {
    const wrapper = mount(KbPopselect, { props: { options, modelValue: 'banana' } })
    const trigger = wrapper.find('.kb-popselect')
    await trigger.trigger('keydown', { key: 'ArrowDown' }) // banana → 跳过 disabled → 无下一个（保持 banana）
    await trigger.trigger('keydown', { key: 'ArrowUp' }) // banana → apple
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['apple'])
    wrapper.unmount()
  })

  it('已选值带 selected 标记', async () => {
    const wrapper = mount(KbPopselect, { props: { options, modelValue: 'apple' } })
    await wrapper.find('.kb-popselect').trigger('click')
    expect(panelOptions()[0].classList.contains('kb-popselect__option--selected')).toBe(true)
    wrapper.unmount()
  })

  it('Escape 关闭面板', async () => {
    const wrapper = mount(KbPopselect, { props: { options } })
    await wrapper.find('.kb-popselect').trigger('click')
    expect(document.querySelectorAll('.kb-popselect__panel')).toHaveLength(1)
    await wrapper.find('.kb-popselect').trigger('keydown', { key: 'Escape' })
    expect(document.querySelectorAll('.kb-popselect__panel')).toHaveLength(0)
    wrapper.unmount()
  })

  it('disabled 触发器不展开', async () => {
    const wrapper = mount(KbPopselect, { props: { options, disabled: true } })
    await wrapper.find('.kb-popselect').trigger('click')
    expect(document.querySelectorAll('.kb-popselect__panel')).toHaveLength(0)
    wrapper.unmount()
  })
})

describe('KbPopselect 键盘补全', () => {
  it('Home/End 跳首尾', async () => {
    const wrapper = mount(KbPopselect, { props: { options } })
    const trigger = wrapper.find('.kb-popselect')
    await trigger.trigger('keydown', { key: 'ArrowDown' }) // 打开并高亮首个
    await trigger.trigger('keydown', { key: 'End' })
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['banana']) // End 跳过 disabled 到最后可用
  })
})

describe('KbPopselect 分组选项（对齐 Select 分组模型）', () => {
  const grouped = [
    { label: '水果', options: [{ label: '苹果', value: 'apple' }, { label: '香蕉', value: 'banana' }] },
    { label: '蔬菜', options: [{ label: '白菜', value: 'cabbage' }] },
  ]

  it('渲染组标题与全部扁平选项', async () => {
    const wrapper = mount(KbPopselect, { props: { options: grouped } })
    await wrapper.find('.kb-popselect').trigger('click')
    const groups = document.querySelectorAll('.kb-popselect__group')
    expect(groups).toHaveLength(2)
    expect(groups[0].textContent).toBe('水果')
    expect(document.querySelectorAll('.kb-popselect__option')).toHaveLength(3)
    wrapper.unmount()
  })

  it('键盘跨组导航并 Enter 选中', async () => {
    const wrapper = mount(KbPopselect, { props: { options: grouped } })
    const trigger = wrapper.find('.kb-popselect')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['cabbage'])
    wrapper.unmount()
  })

  it('扁平与分组混排顺序保持', async () => {
    const mixed = [
      { label: '苹果', value: 'apple' },
      { label: '柑橘', options: [{ label: '香蕉', value: 'banana' }] },
      { label: '白菜', value: 'cabbage' },
    ]
    const wrapper = mount(KbPopselect, { props: { options: mixed } })
    await wrapper.find('.kb-popselect').trigger('click')
    const opts = Array.from(document.querySelectorAll('.kb-popselect__option'))
    expect(opts.map((o) => o.textContent)).toEqual(['苹果', '香蕉', '白菜'])
    wrapper.unmount()
  })
})
