import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import KbMenu from '../Menu.vue'
import type { MenuItemData } from '../Menu.vue'

const items: MenuItemData[] = [
  { label: '首页', key: 'home' },
  { label: '设置', key: 'settings', children: [
    { label: '个人资料', key: 'profile' },
    { label: '危险区', key: 'danger', disabled: true },
  ] },
  { label: '归档', key: 'archive', disabled: true },
]

describe('KbMenu', () => {
  it('渲染叶子项与子菜单标题', () => {
    const wrapper = mount(KbMenu, { props: { items } })
    // 子项常驻 DOM（v-show），只数顶层叶子：首页 + 归档（禁用）
    expect(wrapper.findAll('.kb-menu > .kb-menu__item')).toHaveLength(2)
    expect(wrapper.find('.kb-menu__submenu-title').text()).toContain('设置')
  })

  it('点击叶子项触发 update:modelValue', async () => {
    const wrapper = mount(KbMenu, { props: { items } })
    await wrapper.find('.kb-menu__item').trigger('click')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['home'])
    expect((wrapper.emitted('select')![0][0] as MenuItemData).key).toBe('home')
  })

  it('disabled 叶子不触发且带 aria 标记', async () => {
    const wrapper = mount(KbMenu, { props: { items } })
    const disabled = wrapper.findAll('.kb-menu > .kb-menu__item--disabled') // 顶层：归档
    expect(disabled).toHaveLength(1)
    expect(disabled[0].attributes('aria-disabled')).toBe('true')
    await disabled[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('激活项高亮', async () => {
    const wrapper = mount(KbMenu, { props: { items, modelValue: 'home' } })
    expect(wrapper.find('.kb-menu__item--active').text()).toBe('首页')
  })

  it('子菜单点击展开/收起并渲染子项', async () => {
    const wrapper = mount(KbMenu, { props: { items } })
    expect(wrapper.find('.kb-menu__submenu--open').exists()).toBe(false)
    await wrapper.find('.kb-menu__submenu-title').trigger('click')
    const subItems = wrapper.findAll('.kb-menu__item--sub')
    expect(subItems).toHaveLength(2)
    expect(wrapper.find('.kb-menu__submenu--open').exists()).toBe(true)
    // 再点收起（v-show 隐藏，DOM 仍在）
    await wrapper.find('.kb-menu__submenu-title').trigger('click')
    expect(wrapper.find('.kb-menu__submenu--open').exists()).toBe(false)
    expect(subItems[0].isVisible()).toBe(false)
  })

  it('选中子项触发携带子项 key', async () => {
    const wrapper = mount(KbMenu, { props: { items } })
    await wrapper.find('.kb-menu__submenu-title').trigger('click')
    await wrapper.findAll('.kb-menu__item--sub')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['profile'])
  })

  it('vertical 键盘 ArrowDown 在可用叶子间循环', async () => {
    const wrapper = mount(KbMenu, { props: { items, modelValue: 'home' } })
    await wrapper.find('.kb-menu').trigger('keydown', { key: 'ArrowDown' })
    // home → 下一个可用叶子是 profile（子菜单内）
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['profile'])
  })

  it('horizontal 模式应用对应类名', () => {
    const wrapper = mount(KbMenu, { props: { items, mode: 'horizontal' } })
    expect(wrapper.find('.kb-menu--horizontal').exists()).toBe(true)
  })
})
