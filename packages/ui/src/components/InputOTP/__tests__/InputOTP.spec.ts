import { describe, it, expect } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import KbInputOTP from '../InputOTP.vue'

const fill = async (wrapper: VueWrapper, text: string) => {
  const inputs = wrapper.findAll('input')
  for (let i = 0; i < text.length; i++) {
    await inputs[i].setValue(text[i])
  }
}

describe('KbInputOTP', () => {
  it('渲染 length 个格子', () => {
    const wrapper = mount(KbInputOTP, { props: { length: 4 } })
    expect(wrapper.findAll('input')).toHaveLength(4)
  })

  it('输入单字符上抛并自动前进', async () => {
    const wrapper = mount(KbInputOTP, {
      props: { length: 4 },
      attachTo: document.body, // focus 需要真实挂载
    })
    const inputs = wrapper.findAll('input')
    await inputs[0].setValue('1')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['1'])
    // 自动前进：焦点落到第二格
    expect(document.activeElement).toBe(inputs[1].element)
    wrapper.unmount()
  })

  it('填满触发 complete', async () => {
    const wrapper = mount(KbInputOTP, { props: { length: 3 } })
    await fill(wrapper, '123')
    expect(wrapper.emitted('update:modelValue')![2]).toEqual(['123'])
    expect(wrapper.emitted('complete')![0]).toEqual(['123'])
  })

  it('粘贴整段分发到各格', async () => {
    const wrapper = mount(KbInputOTP, { props: { length: 4 } })
    await wrapper.find('input').trigger('paste', {
      clipboardData: { getData: () => '123456' },
    })
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['1234'])
  })

  it('空格退格删除前一位', async () => {
    const wrapper = mount(KbInputOTP, { props: { length: 4, modelValue: '12' } })
    const inputs = wrapper.findAll('input')
    await inputs[3].trigger('keydown', { key: 'Backspace' }) // 空格退格 → 删 '2'
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['1'])
  })

  it('mask 遮盖显示', () => {
    const wrapper = mount(KbInputOTP, { props: { length: 2, modelValue: 'ab', mask: true } })
    const inputs = wrapper.findAll('input')
    expect((inputs[0].element as HTMLInputElement).value).toBe('•')
    expect((inputs[1].element as HTMLInputElement).value).toBe('•')
  })

  it('disabled 不更新', async () => {
    const wrapper = mount(KbInputOTP, { props: { length: 2, disabled: true } })
    await wrapper.findAll('input')[0].setValue('1')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('aria-label 标注位序', () => {
    const wrapper = mount(KbInputOTP, { props: { length: 2 } })
    expect(wrapper.findAll('input')[1].attributes('aria-label')).toBe('验证码第 2 位')
  })
})

describe('KbInputOTP 方向键', () => {
  it('ArrowLeft/Right 在格间移动焦点', async () => {
    const wrapper = mount(KbInputOTP, {
      props: { length: 4, modelValue: '12' },
      attachTo: document.body,
    })
    const inputs = wrapper.findAll('input')
    await inputs[2].trigger('keydown', { key: 'ArrowLeft' })
    expect(document.activeElement).toBe(inputs[1].element)
    await inputs[1].trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement).toBe(inputs[2].element)
    wrapper.unmount()
  })
})
