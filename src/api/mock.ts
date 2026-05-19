// Mock data definitions used when the app runs in development
// or when the real backend is unavailable.

interface Todo {
  id: string | number;
  title: string;
  description?: string;
  completed: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface PaginationResponse {
  data: Todo[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const mockTodos: Todo[] = [
  {
    id: '1',
    title: 'Learn React',
    description: 'Study React fundamentals and hooks',
    completed: false,
    category: 'learning',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Build Todo App',
    description: 'Create a functional todo application',
    completed: true,
    category: 'work',
    priority: 'high',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Implement WebSocket',
    description: 'Add real-time updates with WebSocket',
    completed: false,
    category: 'work',
    priority: 'medium',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Write Documentation',
    description: 'Create comprehensive API documentation',
    completed: false,
    category: 'work',
    priority: 'medium',
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Exercise',
    description: 'Go for a 30-minute run',
    completed: false,
    category: 'health',
    priority: 'medium',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
  },
];

export const getMockTodos = ({ page = 1, limit = 10, search = '', status = '', category = '', priority = '' }: { page?: number; limit?: number; search?: string; status?: string; category?: string; priority?: string; }): PaginationResponse => {
  // Start with all mock todos and apply the requested filters.
  let filtered = [...mockTodos];

  // Text search on title and description.
  if (search) {
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        (t.description && t.description.toLowerCase().includes(search.toLowerCase()))
    );
  }

  if (status === 'completed') {
    filtered = filtered.filter((t) => t.completed);
  } else if (status === 'incomplete') {
    filtered = filtered.filter((t) => !t.completed);
  }

  if (category) {
    filtered = filtered.filter((t) => t.category === category);
  }

  if (priority) {
    filtered = filtered.filter((t) => t.priority === priority);
  }

  // Pagination logic: return only one page of results.
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedTodos = filtered.slice(startIndex, endIndex);

  return {
    data: paginatedTodos,
    total: filtered.length,
    page,
    limit,
    totalPages: Math.ceil(filtered.length / limit),
  };
};

export const createMockTodo = (payload: Partial<Todo>): Todo => {
  const newTodo: Todo = {
    id: String(mockTodos.length + 1 + Math.floor(Math.random() * 1000)),
    title: payload.title?.trim() || 'Untitled Todo',
    description: payload.description?.trim() || '',
    completed: payload.completed ?? false,
    category: payload.category,
    priority: payload.priority,
    dueDate: payload.dueDate,
    createdAt: new Date().toISOString(),
  }
  mockTodos.unshift(newTodo)
  return newTodo
}

export const updateMockTodo = (id: string | number, payload: Partial<Todo>): Todo => {
  const index = mockTodos.findIndex((todo) => String(todo.id) === String(id))
  if (index === -1) {
    throw new Error('Todo not found')
  }

  mockTodos[index] = {
    ...mockTodos[index],
    ...payload,
    id: mockTodos[index].id,
    updatedAt: new Date().toISOString(),
  }

  return mockTodos[index]
}

export const deleteMockTodo = (id: string | number): { success: boolean } => {
  const index = mockTodos.findIndex((todo) => String(todo.id) === String(id))
  if (index === -1) {
    throw new Error('Todo not found')
  }
  mockTodos.splice(index, 1)
  return { success: true }
}
