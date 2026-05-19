// Shared shape for a todo item used across the app.
// This interface is the contract for API payloads, form data, and list rendering.
export interface Todo {
  id: string | number;
  title: string;
  description?: string;
  completed: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
  dueDate?: string; // optional due date in ISO format
  createdAt?: string;
  updatedAt?: string;
}

// Minimal user profile shape used in auth and header display.
export interface User {
  id?: number;
  name?: string;
  email: string;
  role?: 'admin' | 'member';
}

export interface ApiListResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  page: number;
  limit: number;
}

export interface QueryParams {
  page: number;
  limit: number;
  search?: string;
  status?: 'completed' | 'incomplete' | '';
  category?: string;
  priority?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// API AxiosInstance type
import type { AxiosInstance } from 'axios';

export type ApiClient = AxiosInstance;

