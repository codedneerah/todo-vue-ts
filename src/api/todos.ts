import { api } from './axios'
import { getMockTodos, createMockTodo, updateMockTodo, deleteMockTodo } from './mock'
import type { Todo, User } from '../components/types'

// Enable mock mode for development/testing by reading a Vite env flag.
// This is useful when the backend is unavailable or when working locally.
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true'
const FALLBACK_TO_MOCK = true // Use mock data if the API request fails.

const DEMO_USERS: User[] = [
  { id: 1, name: 'Demo User', email: 'user@example.com', role: 'member' },
  { id: 2, name: 'Admin User', email: 'admin@example.com', role: 'admin' },
]

const createMockAuthResponse = (email: string, name?: string): { user: User; token: string } => {
  const existingUser = DEMO_USERS.find((u) => u.email === email)
  const user = existingUser ?? {
    id: Math.floor(Math.random() * 10000) + 100,
    name: name || email.split('@')[0],
    email,
    role: email === 'admin@example.com' ? 'admin' : 'member',
  }
  return {
    user,
    token: `demo-token-${Date.now()}`,
  }
}

const fallbackLogin = async (credentials: { email: string; password: string }) => {
  return createMockAuthResponse(credentials.email, credentials.email === 'admin@example.com' ? 'Admin User' : 'Demo User')
}

const fallbackRegister = async (userData: { email: string; password: string; name: string }) => {
  return createMockAuthResponse(userData.email, userData.name)
}

// ====== TYPES ======
// Generic pagination shape returned by our todo API helpers.
interface PaginationResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Re-export for compatibility
export type { PaginationResponse };

// ====== TODO ENDPOINTS ======

/**
 * Get all todos with pagination (public todos)
 */
// Fetch a paginated list of todos from the backend or mock data.
// The query parameters are optional and used for filtering and paging.
export const getTodos = async ({
  page = 1,
  limit = 10, 
  search = '',
  status = '',
  category = '',
  priority = ''
}: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
  priority?: string;
}): Promise<PaginationResponse<Todo>> => {
  if (USE_MOCK_DATA) {
    // If mock mode is active, skip the backend entirely and return generated data.
    return getMockTodos({ page, limit, search, status, category, priority });
  }

  try {
    // Primary backend request path. We use /tasks first and will fallback if needed.
    console.log('📋 Fetching from /tasks...');
    const response = await api.get('/tasks', {
      params: {
        page,
        skip: (page - 1) * limit,
        limit: limit,
        search: search || undefined,
        status: status || undefined,
        category: category || undefined,
        priority: priority || undefined,
      },
    });

    console.log('✅ getTodos response from /tasks:', response.data);
    
    if (response.data && response.data.data && response.data.meta) {
      // Standard API response with `data` payload and `meta` pagination details.
      return {
        data: response.data.data,
        total: response.data.meta.total || response.data.data.length,
        page: response.data.meta.page || page,
        limit: response.data.meta.limit || limit,
        totalPages: response.data.meta.totalPages || Math.ceil((response.data.meta.total || response.data.data.length) / limit),
      };
    }
    
    if (response.data && response.data.data) {
      return {
        data: response.data.data,
        total: response.data.total || response.data.data.length,
        page,
        limit: limit,
        totalPages: Math.ceil((response.data.total || response.data.data.length) / limit),
      };
    }
    
    if (Array.isArray(response.data)) {
      return {
        data: response.data.slice((page - 1) * limit, page * limit),
        total: response.data.length,
        page,
        limit: limit,
        totalPages: Math.ceil(response.data.length / limit),
      };
    }
    
    // @ts-ignore
    return response.data;
  } catch (error: any) {
    console.error('❌ getTodos error on /tasks:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      message: error.message,
      data: error.response?.data,
    });
    
    if (error.response?.status === 404) {
      // If the /tasks endpoint does not exist, try the legacy /todos endpoint.
      console.log('📋 /tasks not found, trying /todos endpoint as fallback...');
      try {
        const fallbackResponse = await api.get('/todos', {
          params: {
            page,
            skip: (page - 1) * limit,
            limit: limit,
            search: search || undefined,
            status: status || undefined,
            category: category || undefined,
            priority: priority || undefined,
          },
        });
        
        if (fallbackResponse.data && fallbackResponse.data.data && fallbackResponse.data.meta) {
          return {
            data: fallbackResponse.data.data,
            total: fallbackResponse.data.meta.total || fallbackResponse.data.data.length,
            page: fallbackResponse.data.meta.page || page,
            limit: fallbackResponse.data.meta.limit || limit,
            totalPages: fallbackResponse.data.meta.totalPages || Math.ceil((fallbackResponse.data.meta.total || fallbackResponse.data.data.length) / limit),
          };
        }
        
        if (fallbackResponse.data && fallbackResponse.data.data) {
          return {
            data: fallbackResponse.data.data,
            total: fallbackResponse.data.total || fallbackResponse.data.data.length,
            page,
            limit: limit,
            totalPages: Math.ceil((fallbackResponse.data.total || fallbackResponse.data.data.length) / limit),
          };
        }
        
        if (Array.isArray(fallbackResponse.data)) {
          return {
            data: fallbackResponse.data.slice((page - 1) * limit, page * limit),
            total: fallbackResponse.data.length,
            page,
            limit: limit,
            totalPages: Math.ceil(fallbackResponse.data.length / limit),
          };
        }
        
        // @ts-ignore
        return fallbackResponse.data;
      } catch (taskError: any) {
        console.error('❌ /tasks endpoint also failed:', taskError.message);
      }
    }
    
    if (FALLBACK_TO_MOCK) {
      // When the API is unavailable, return mock data so the app remains interactive.
      console.log('📦 Falling back to mock data due to API error');
      // @ts-ignore mock return type
      return getMockTodos({ page, limit, search, status, category, priority });
    }
    
    throw new Error(
      error.response?.data?.message || 
      `Failed to fetch todos (${error.response?.status || 'Network error'})`
    );
  }
};

export const getTodoById = async (id: string | number): Promise<Todo> => {
  // Fetch details for a single todo item by its id.
  const response = await api.get(`/tasks/${id}`);
  return response.data;
};

export const createTodo = async (payload: Partial<Todo>): Promise<Todo> => {
  if (USE_MOCK_DATA) {
    return createMockTodo(payload)
  }

  try {
    const response = await api.post('/tasks', payload)
    return response.data
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      console.warn('⚠️ Create todo API failed, falling back to local mock mode.', error)
      return createMockTodo(payload)
    }
    throw error
  }
};

export const updateTodo = async ({ id, payload }: { id: string | number; payload: Partial<Todo> }): Promise<Todo> => {
  if (USE_MOCK_DATA) {
    return updateMockTodo(id, payload)
  }

  try {
    const response = await api.put(`/tasks/${id}`, payload)
    return response.data
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      console.warn('⚠️ Update todo API failed, falling back to local mock mode.', error)
      return updateMockTodo(id, payload)
    }
    throw error
  }
};

export const deleteTodo = async (id: string | number): Promise<{ success: boolean }> => {
  if (USE_MOCK_DATA) {
    return deleteMockTodo(id)
  }

  try {
    await api.delete(`/tasks/${id}`)
    return { success: true }
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      console.warn('⚠️ Delete todo API failed, falling back to local mock mode.', error)
      return deleteMockTodo(id)
    }
    throw error
  }
};

export const getUserTodos = async ({
  page = 1,
  limit = 10,
  search = '',
  status = '',
  category = '',
  priority = ''
}: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  category?: string;
  priority?: string;
}): Promise<PaginationResponse<Todo>> => {
  return getTodos({ page, limit, search, status, category, priority });
};

// Auth functions
export const register = async (userData: { email: string; password: string; name: string }): Promise<any> => {
  if (USE_MOCK_DATA) {
    return fallbackRegister(userData)
  }

  try {
    const response = await api.post('/auth/register', userData)
    return response.data
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      console.warn('⚠️ Register API failed, falling back to demo auth mode.', error)
      return fallbackRegister(userData)
    }
    throw error
  }
};

export const login = async (credentials: { email: string; password: string }): Promise<any> => {
  if (USE_MOCK_DATA) {
    return fallbackLogin(credentials)
  }

  try {
    const response = await api.post('/auth/login', credentials)
    return response.data
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      console.warn('⚠️ Login API failed, falling back to demo auth mode.', error)
      return fallbackLogin(credentials)
    }
    throw error
  }
};

export const getCurrentUser = async (): Promise<any> => {
  try {
    const response = await api.get('/auth/me')
    return response.data
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      const storedUser = localStorage.getItem('user')
      return storedUser ? JSON.parse(storedUser) : null
    }
    throw error
  }
};

export const logout = async (): Promise<any> => {
  if (USE_MOCK_DATA) {
    return { success: true }
  }

  try {
    const response = await api.post('/auth/logout')
    return response.data
  } catch (error) {
    if (FALLBACK_TO_MOCK) {
      console.warn('⚠️ Logout API failed, continuing with client-side sign out.', error)
      return { success: true }
    }
    throw error
  }
};

// WebSocket functions
export const connectWebSocket = (_onMessage: (data: any) => void, _onError?: (error: Event) => void): WebSocket | null => {
  return null;
};

export const disconnectWebSocket = (): void => {
};

export const sendWebSocketMessage = (_message: any): boolean => {
  return false;
};

export const getWebSocketStatus = (): string => {
  return 'disconnected';
};
