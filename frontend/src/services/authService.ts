import api from './api';
import type { ApiResponse, AuthResponse, User } from '../types/index';

export const authService = {
  // Registro
  register: async (name: string, email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      '/auth/register',
      { name, email, password }
    );
    return response.data;
  },

  // Login
  login: async (email: string, password: string) => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      '/auth/login',
      { email, password }
    );
    return response.data;
  },

  // Obtener perfil
  getProfile: async () => {
    const response = await api.get<ApiResponse<{ user: User }>>('/auth/profile');
    return response.data;
  },
};