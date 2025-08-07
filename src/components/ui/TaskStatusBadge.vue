<script setup lang="ts">
import { TASK_STATUS_LABELS, type TaskStatus } from '../../types/task';

defineProps<{ modelValue: TaskStatus }>()

const emit = defineEmits<{ (e: 'update:modelValue', value: TaskStatus): void }>()

function onChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value as TaskStatus
  emit('update:modelValue', value)
}
</script>

<template>
  <select
    class="border px-2 py-1 rounded text-sm transition-colors"
    :class="{'text-green-600': modelValue === 'done', 'text-blue-600': modelValue === 'in_progress', 'text-gray-500': modelValue === 'not_started'}"
    :value="modelValue"
    @change="onChange"
  >
    <option
      v-for="(label, value) in TASK_STATUS_LABELS"
      :key="value"
      :value="value"
    >
      {{ label }}
    </option>
  </select>
</template>

<style scoped>

</style>