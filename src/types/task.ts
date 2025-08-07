export type TaskStatus = 'not_started' | 'in_progress' | 'done'
export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  done: 'Done',
  in_progress: 'In progress',
  not_started: 'Not started'
} as const

export interface Task {
  id: number
  title: string
  status: TaskStatus
}