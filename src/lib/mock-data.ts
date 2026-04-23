export interface Todo {
  id: number
  title: string
  completed: boolean
  created_at: string
}

export const todos: Todo[] = [
  {
    id: 1,
    title: 'Belajar Next.js API Routes',
    completed: false,
    created_at: '2025-04-20T08:00:00.000Z',
  },
  {
    id: 2,
    title: 'Membuat mock data',
    completed: true,
    created_at: '2025-04-20T09:00:00.000Z',
  },
  {
    id: 3,
    title: 'Integrasi database',
    completed: false,
    created_at: '2025-04-20T10:00:00.000Z',
  },
]