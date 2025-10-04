import { apiClient } from '../api/client';
import { User, LoginForm, RegisterForm } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants';

// Mock user data for development/testing
const MOCK_USER: User = {
  id: '1',
  name: 'John Doe',
  email: 'test@example.com',
  avatar: 'https://via.placeholder.com/150',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Mock credentials for testing
const MOCK_CREDENTIALS = {
  email: 'test@example.com',
  password: 'password123',
};

export class AuthService {
  async login(credentials: LoginForm): Promise<{ user: User; token: string }> {
    try {
      // For development/testing, use mock authentication
      if (__DEV__) {
        return this.mockLogin(credentials);
      }

      // In production, use real API
      const response = await apiClient.post<{ user: User; token: string }>('/auth/login', credentials);
      
      if (response.success) {
        // Store token and user data
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
        await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.data.user));
        
        return response.data;
      }
      
      throw new Error(response.message || 'Login failed');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async register(userData: RegisterForm): Promise<{ user: User; token: string }> {
    try {
      // For development/testing, use mock registration
      if (__DEV__) {
        return this.mockRegister(userData);
      }

      // In production, use real API
      const response = await apiClient.post<{ user: User; token: string }>('/auth/register', userData);
      
      if (response.success) {
        // Store token and user data
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
        await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(response.data.user));
        
        return response.data;
      }
      
      throw new Error(response.message || 'Registration failed');
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      // Clear stored data
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.AUTH_TOKEN,
        STORAGE_KEYS.USER_DATA,
      ]);

      // In production, also call API logout endpoint
      if (!__DEV__) {
        await apiClient.post('/auth/logout');
      }
    } catch (error) {
      console.error('Logout error:', error);
      // Continue with logout even if API call fails
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
      if (userData) {
        return JSON.parse(userData);
      }
      return null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  async getToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch (error) {
      console.error('Get token error:', error);
      return null;
    }
  }

  async refreshToken(): Promise<string | null> {
    try {
      if (__DEV__) {
        // Mock token refresh
        const newToken = 'mock-refreshed-token-' + Date.now();
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, newToken);
        return newToken;
      }

      // In production, call refresh token API
      const response = await apiClient.post<{ token: string }>('/auth/refresh');
      
      if (response.success) {
        await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
        return response.data.token;
      }
      
      throw new Error('Token refresh failed');
    } catch (error) {
      console.error('Refresh token error:', error);
      return null;
    }
  }

  // Mock methods for development/testing
  private async mockLogin(credentials: LoginForm): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(() => resolve(undefined), 1000));

    // Check mock credentials
    if (credentials.email === MOCK_CREDENTIALS.email && credentials.password === MOCK_CREDENTIALS.password) {
      const token = 'mock-jwt-token-' + Date.now();
      
      // Store token and user data
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(MOCK_USER));
      
      return {
        user: MOCK_USER,
        token,
      };
    }
    
    throw new Error('Invalid credentials. Use test@example.com / password123');
  }

  private async mockRegister(userData: RegisterForm): Promise<{ user: User; token: string }> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(() => resolve(undefined), 1000));

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: userData.name,
      email: userData.email,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const token = 'mock-jwt-token-' + Date.now();
    
    // Store token and user data
    await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(newUser));
    
    return {
      user: newUser,
      token,
    };
  }
}

export const authService = new AuthService();
