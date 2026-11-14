<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'KbMasonry' })

export interface MasonryProps {
  /** 列数 */
  columns?: number
  /** 列间距（px） */
  gap?: number
}

const props = withDefaults(defineProps<MasonryProps>(), {
  columns: 3,
  gap: 16,
})

const cols = computed(() => Math.max(1, Math.floor(props.columns)))

const style = computed(() => ({
  columnCount: String(cols.value),
  columnGap: `${props.gap}px`,
}))
</script>

<template>
  <div class="kb-masonry" :style="style">
    <slot />
  </div>
</template>
