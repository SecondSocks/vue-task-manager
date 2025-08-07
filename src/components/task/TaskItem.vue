<script setup lang="ts">
import type { Task } from '../../types/task';
import TaskStatusBadge from '../ui/TaskStatusBadge.vue';

const props = defineProps<{ task: Task }>()

const emit = defineEmits<{ (e: 'update-status', id: number, status: Task['status']): void }>()

function handleStatusChange(newStatus: Task['status']) {
  emit('update-status', props.task.id, newStatus)
}
</script>

<template>
  <li class="flex justify-between items-center py-2 border-b animate-fade">
    <span>{{ task.title }}</span>
    <TaskStatusBadge :model-value="task.status" @update:model-value="handleStatusChange" />
  </li>
</template>

<style scoped>

</style>