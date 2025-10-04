import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../store';
import { loginStart, loginSuccess, loginFailure, logout } from '../store/slices/authSlice';
import { authApi } from '../api/endpoints';
import { storage } from '../utils/storage';
import { LoginForm, RegisterForm, User } from '../types';
import { authService } from '../services/authService';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, token, isAuthenticated, isLoading } = useAppSelector((state: any) => state.auth);

  const login = async (credentials: LoginForm) => {
    try {
      dispatch(loginStart());

      // Use mock auth in development to avoid network errors
      if (__DEV__) {
        const data = await authService.login(credentials);
        await storage.setAuthToken(data.token);
        await storage.setUserData(data.user);
        dispatch(loginSuccess({ user: data.user, token: data.token }));
        return;
      }

      const response = await authApi.login(credentials);

      if (response.success) {
        await storage.setAuthToken(response.data.token);
        await storage.setUserData(response.data.user);
        dispatch(loginSuccess(response.data));
      } else {
        dispatch(loginFailure());
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(loginFailure());
      throw error;
    }
  };

  const register = async (userData: RegisterForm) => {
    try {
      dispatch(loginStart());

      // Use mock registration in development
      if (__DEV__) {
        const data = await authService.register(userData);
        await storage.setAuthToken(data.token);
        await storage.setUserData(data.user);
        dispatch(loginSuccess({ user: data.user, token: data.token }));
        return;
      }

      const response = await authApi.register(userData);

      if (response.success) {
        await storage.setAuthToken(response.data.token);
        await storage.setUserData(response.data.user);
        dispatch(loginSuccess(response.data));
      } else {
        dispatch(loginFailure());
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(loginFailure());
      throw error;
    }
  };

  const logoutUser = async () => {
    try {
      if (__DEV__) {
        await authService.logout();
      } else {
        await authApi.logout();
      }
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      await storage.removeAuthToken();
      await storage.removeUserData();
      dispatch(logout());
    }
  };

  const checkAuthState = async () => {
    try {
      const storedToken = await storage.getAuthToken();
      const storedUser = await storage.getUserData<User>();
      
      if (storedToken && storedUser) {
        dispatch(loginSuccess({ user: storedUser, token: storedToken }));
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout: logoutUser,
    checkAuthState,
  };
};
