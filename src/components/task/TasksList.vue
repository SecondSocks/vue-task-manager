<script setup lang="ts">
import { ref } from 'vue';
import type { Task } from '../../types/task';
import TaskItem from './TaskItem.vue';

const tasks = ref<Task[]>([
  { id: 1, title: 'Создать архитектуру', status: 'done' },
  { id: 2, title: 'Типизировать компоненты', status: 'in_progress' },
  { id: 3, title: 'Показать список задач', status: 'not_started' },
])

const newTaskTitle = ref('')

function addTask() {
  if (!newTaskTitle.value.trim()) return

  const newTask: Task = {
    id: Date.now(),
    title: newTaskTitle.value.trim(),
    status: 'not_started'
  }

  tasks.value.push(newTask)
  newTaskTitle.value = ''
}

function updateStatus(id: number, newStatus: Task['status']) {
  const task = tasks.value.find(task => task.id === id)
  if (task) task.status = newStatus
}
</script>

<template>
  <div class="space-y-6">
    <form @submit.prevent="addTask" class="flex gap-2">
      <input 
        v-model="newTaskTitle"
        type="text"
        placeholder="Enter task..."
        class="border border-gray-400 px-3 py-2 rounded-xl w-full outline-none focus:border-white transition-colors"
      />
      <button
        type="submit"
        class="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors"
      >
        Добавить
      </button>
    </form>

    <ul>
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @update-status="updateStatus"
      />
    </ul>
  </div>
  
</template>

<style scoped>

</style>