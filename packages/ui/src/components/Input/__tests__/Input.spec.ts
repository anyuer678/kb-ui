import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import KbInput from '../Input.vue'

describe('KbInput', () => {
  it('渲染 value', () => {
    const wrapper = mount(KbInput, { props: { modelValue: 'hello' } })
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe('hello')
  })

  it('输入触发 update:modelValue', async () => {
    const wrapper = mount(KbInput, { props: { modelValue: '' } })
    await wrapper.find('input').setValue('abc')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['abc'])
  })

  it('disabled 禁止输入', async () => {
    const wrapper = mount(KbInput, { props: { disabled: true } })
    const input = wrapper.find('input')
    expect(input.attributes('disabled')).toBeDefined()
    await input.setValue('x')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('clearable 点击清空', async () => {
    const wrapper = mount(KbInput, { props: { modelValue: 'text', clearable: true } })
    await wrapper.find('.kb-input__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([''])
  })

  it('min/max/step 透传到原生 input（issue #71）', () => {
    const wrapper = mount(KbInput, {
      props: { type: 'number', min: 1, max: '100', step: 0.5 },
    })
    const input = wrapper.find('input')
    expect(input.attributes('min')).toBe('1')
    expect(input.attributes('max')).toBe('100')
    expect(input.attributes('step')).toBe('0.5')
  })

  it('未传 min/max/step 时不渲染对应属性', () => {
    const wrapper = mount(KbInput, { props: { modelValue: '' } })
    const input = wrapper.find('input')
    expect(input.attributes('min')).toBeUndefined()
    expect(input.attributes('max')).toBeUndefined()
    expect(input.attributes('step')).toBeUndefined()
  })
})
