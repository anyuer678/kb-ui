<script setup lang="ts">
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'KbInputOTP' })

export interface InputOTPProps {
  /** 当前值（长度 ≤ length） */
  modelValue?: string
  /** 格数 */
  length?: number
  disabled?: boolean
  /** 遮盖显示（密码型验证码） */
  mask?: boolean
  placeholder?: string
}

const props = withDefaults(defineProps<InputOTPProps>(), {
  modelValue: '',
  length: 6,
  disabled: false,
  mask: false,
  placeholder: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  /** 填满 length 位时触发一次 */
  complete: [value: string]
}>()

const inputEls = ref<HTMLInputElement[]>([])

/** 内部状态：父组件未接 v-model 时也能累积输入（非受控兜底） */
const inner = ref(props.modelValue ?? '')
watch(() => props.modelValue, (v) => { inner.value = v ?? '' })

// 注意：withDefaults 给了 modelValue ''，不能用 ?? 判断——空串时回落到内部状态
const value = computed(() => (props.modelValue && props.modelValue.length ? props.modelValue : inner.value))

const cellValue = (i: number): string => value.value[i] ?? ''

function focusCell(i: number): void {
  inputEls.value[Math.min(Math.max(i, 0), props.length - 1)]?.focus()
}

function commit(next: string): void {
  const v = next.slice(0, props.length)
  inner.value = v
  emit('update:modelValue', v)
  emit('change', v)
  if (v.length === props.length) emit('complete', v)
}

function handleInput(i: number, event: Event): void {
  const el = event.target as HTMLInputElement
  const ch = (el.value || '').slice(-1) // 单格取最新输入字符
  if (!ch || props.disabled) return
  const arr = value.value.split('')
  while (arr.length < i) arr.push('')
  arr[i] = ch
  const next = arr.join('')
  commit(next)
  el.value = ch
  if (i < props.length - 1) focusCell(i + 1)
}

function handleKeydown(i: number, event: KeyboardEvent): void {
  if (props.disabled) return
  if (event.key === 'Backspace') {
    event.preventDefault()
    const arr = value.value.split('')
    if (arr[i]) {
      arr.splice(i, 1)
      commit(arr.join(''))
      focusCell(i)
      return
    }
    if (arr.length > 0) {
      // 空格退格：删除值末位（值可能不满格）
      arr.splice(arr.length - 1, 1)
      commit(arr.join(''))
      focusCell(arr.length)
    }
    return
  }
  if (event.key === 'ArrowLeft' && i > 0) {
    event.preventDefault()
    focusCell(i - 1)
  }
  if (event.key === 'ArrowRight' && i < props.length - 1) {
    event.preventDefault()
    focusCell(i + 1)
  }
}

function handlePaste(i: number, event: ClipboardEvent): void {
  if (props.disabled) return
  event.preventDefault()
  const text = (event.clipboardData?.getData('text') || '').trim()
  if (!text) return
  commit(value.value.slice(0, i) + text)
  focusCell(Math.min(i + text.length, props.length - 1))
}
</script>

<template>
  <div class="kb-otp" :class="{ 'kb-otp--disabled': disabled }" role="group">
    <input
      v-for="n in length"
      :key="n"
      :ref="(el) => { if (el) inputEls[n - 1] = el as HTMLInputElement }"
      class="kb-otp__cell"
      :class="{ 'kb-otp__cell--filled': !!cellValue(n - 1) }"
      type="text"
      inputmode="numeric"
      autocomplete="one-time-code"
      maxlength="1"
      :value="mask && cellValue(n - 1) ? '•' : cellValue(n - 1)"
      :placeholder="placeholder"
      :disabled="disabled"
      :aria-label="`验证码第 ${n} 位`"
      @input="handleInput(n - 1, $event)"
      @keydown="handleKeydown(n - 1, $event)"
      @paste="handlePaste(n - 1, $event)"
      @focus="(el) => (el.target as HTMLInputElement).select()"
    />
  </div>
</template>
