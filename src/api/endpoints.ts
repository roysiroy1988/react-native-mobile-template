import { apiClient } from './client';
import { User, LoginForm, RegisterForm } from '../types';

export const authApi = {
  // Login user
  login: async (credentials: LoginForm) => {
    return apiClient.post<{ user: User; token: string }>('/auth/login', credentials);
  },

  // Register user
  register: async (userData: RegisterForm) => {
    return apiClient.post<{ user: User; token: string }>('/auth/register', userData);
  },

  // Get current user profile
  getProfile: async () => {
    return apiClient.get<User>('/auth/profile');
  },

  // Update user profile
  updateProfile: async (userData: Partial<User>) => {
    return apiClient.put<User>('/auth/profile', userData);
  },

  // Refresh token
  refreshToken: async () => {
    return apiClient.post<{ token: string }>('/auth/refresh');
  },

  // Logout
  logout: async () => {
    return apiClient.post('/auth/logout');
  },

  // Forgot password
  forgotPassword: async (email: string) => {
    return apiClient.post('/auth/forgot-password', { email });
  },

  // Reset password
  resetPassword: async (token: string, password: string) => {
    return apiClient.post('/auth/reset-password', { token, password });
  },

  // Change password
  changePassword: async (currentPassword: string, newPassword: string) => {
    return apiClient.post('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  },
};

export const userApi = {
  // Get all users (paginated)
  getUsers: async (page: number = 1, limit: number = 10) => {
    return apiClient.get<User[]>(`/users?page=${page}&limit=${limit}`);
  },

  // Get user by ID
  getUserById: async (userId: string) => {
    return apiClient.get<User>(`/users/${userId}`);
  },

  // Update user
  updateUser: async (userId: string, userData: Partial<User>) => {
    return apiClient.put<User>(`/users/${userId}`, userData);
  },

  // Delete user
  deleteUser: async (userId: string) => {
    return apiClient.delete(`/users/${userId}`);
  },

  // Upload avatar
  uploadAvatar: async (formData: FormData, onProgress?: (progress: number) => void) => {
    return apiClient.uploadFile<{ avatarUrl: string }>('/users/avatar', formData, onProgress);
  },
};
