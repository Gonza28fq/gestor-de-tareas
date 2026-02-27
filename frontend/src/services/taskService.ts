import api from './api';
import type { ApiResponse, Task, TasksResponse } from '../types/index';

export const taskService = {
  // Obtener todas las tareas
  getTasks: async (filters?: {
    completed?: boolean;
    category?: string;
    priority?: string;
  }) => {
    const params = new URLSearchParams();
    if (filters?.completed !== undefined) {
      params.append('completed', String(filters.completed));
    }
    if (filters?.category) {
      params.append('category', filters.category);
    }
    if (filters?.priority) {
      params.append('priority', filters.priority);
    }
    const response = await api.get<ApiResponse<TasksResponse>>(
      `/tasks?${params.toString()}`
    );
    return response.data;
  },

  getTaskById: async (id: string) => {
    const response = await api.get<ApiResponse<{ task: Task }>>(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (taskData: Partial<Task>) => {
    const response = await api.post<ApiResponse<{ task: Task }>>('/tasks', taskData);
    return response.data;
  },

  updateTask: async (id: string, taskData: Partial<Task>) => {
    const response = await api.put<ApiResponse<{ task: Task }>>(`/tasks/${id}`, taskData);
    return response.data;
  },

  deleteTask: async (id: string) => {
    const response = await api.delete<ApiResponse<void>>(`/tasks/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get<ApiResponse<any>>('/tasks/stats');
    return response.data;
  },

  // 👈 Subtareas
  addSubtask: async (taskId: string, title: string) => {
    const response = await api.post<ApiResponse<{ task: Task }>>(
      `/tasks/${taskId}/subtasks`,
      { title }
    );
    return response.data;
  },

  toggleSubtask: async (taskId: string, subtaskId: string) => {
    const response = await api.put<ApiResponse<{ task: Task }>>(
      `/tasks/${taskId}/subtasks/${subtaskId}`,
      {}
    );
    return response.data;
  },

  deleteSubtask: async (taskId: string, subtaskId: string) => {
    const response = await api.delete<ApiResponse<{ task: Task }>>(
      `/tasks/${taskId}/subtasks/${subtaskId}`
    );
    return response.data;
  },
};