<script setup lang="ts">
import { computed, ref } from 'vue'

defineOptions({ name: 'KbMenu' })

export interface MenuItemData {
  label: string
  key: string
  disabled?: boolean
  /** 子菜单（有 children 即渲染为子菜单项） */
  children?: MenuItemData[]
}

export interface MenuProps {
  /** 布局方向 */
  mode?: 'vertical' | 'horizontal'
  /** 当前激活的叶子 key */
  modelValue?: string
  items?: MenuItemData[]
}

const props = withDefaults(defineProps<MenuProps>(), {
  mode: 'vertical',
  modelValue: '',
  items: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [key: string]
  change: [key: string]
  select: [item: MenuItemData]
}>()

/** 展开中的子菜单 key 集合（v1：两种 mode 均为点击展开） */
const expanded = ref<Set<string>>(new Set())

const flatLeaves = computed<MenuItemData[]>(() => {
  const out: MenuItemData[] = []
  const walk = (items: MenuItemData[]) => {
    for (const it of items) {
      if (it.children?.length) walk(it.children)
      else out.push(it)
    }
  }
  walk(props.items)
  return out
})

const leafKeys = computed(() => flatLeaves.value.filter((it) => !it.disabled).map((it) => it.key))

function hasChildren(item: MenuItemData): boolean {
  return !!item.children?.length
}

function toggleSubmenu(key: string): void {
  const next = new Set(expanded.value)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  expanded.value = next
}

function isExpanded(key: string): boolean {
  return expanded.value.has(key)
}

function selectLeaf(item: MenuItemData): void {
  if (item.disabled) return
  emit('update:modelValue', item.key)
  emit('change', item.key)
  emit('select', item)
}

function handleKeydown(event: KeyboardEvent): void {
  const keys = leafKeys.value
  if (!keys.length) return
  const forward =
    (event.key === 'ArrowDown' && props.mode === 'vertical') ||
    (event.key === 'ArrowRight' && props.mode === 'horizontal')
  const backward =
    (event.key === 'ArrowUp' && props.mode === 'vertical') ||
    (event.key === 'ArrowLeft' && props.mode === 'horizontal')
  if (!forward && !backward) return
  event.preventDefault()
  const current = keys.indexOf(props.modelValue)
  const next = current < 0
    ? (forward ? 0 : keys.length - 1)
    : (current + (forward ? 1 : keys.length - 1)) % keys.length
  const target = flatLeaves.value.find((it) => it.key === keys[next])
  if (target) {
    emit('update:modelValue', target.key)
    emit('change', target.key)
  }
}
</script>

<template>
  <ul class="kb-menu" :class="`kb-menu--${mode}`" role="menubar" :aria-orientation="mode" @keydown="handleKeydown">
    <template v-for="item in items" :key="item.key">
      <!-- 叶子项 -->
      <li
        v-if="!hasChildren(item)"
        class="kb-menu__item"
        :class="{
          'kb-menu__item--active': item.key === modelValue,
          'kb-menu__item--disabled': item.disabled,
        }"
        role="menuitem"
        :aria-disabled="item.disabled || undefined"
        :tabindex="item.disabled ? -1 : 0"
        @click="selectLeaf(item)"
        @keydown.enter="selectLeaf(item)"
      >
        {{ item.label }}
      </li>
      <!-- 子菜单项 -->
      <li v-else class="kb-menu__submenu" :class="{ 'kb-menu__submenu--open': isExpanded(item.key) }">
        <div
          class="kb-menu__submenu-title"
          role="menuitem"
          aria-haspopup="true"
          :aria-expanded="isExpanded(item.key)"
          tabindex="0"
          @click="toggleSubmenu(item.key)"
          @keydown.enter="toggleSubmenu(item.key)"
        >
          {{ item.label }}
          <span class="kb-menu__arrow" aria-hidden="true">▾</span>
        </div>
        <ul v-show="isExpanded(item.key)" class="kb-menu__sub" role="menu">
          <li
            v-for="child in item.children"
            :key="child.key"
            class="kb-menu__item kb-menu__item--sub"
            :class="{
              'kb-menu__item--active': child.key === modelValue,
              'kb-menu__item--disabled': child.disabled,
            }"
            role="menuitem"
            :aria-disabled="child.disabled || undefined"
            :tabindex="child.disabled ? -1 : 0"
            @click.stop="selectLeaf(child)"
            @keydown.enter.stop="selectLeaf(child)"
          >
            {{ child.label }}
          </li>
        </ul>
      </li>
    </template>
  </ul>
</template>
