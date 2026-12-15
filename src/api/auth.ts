import { apiClient } from './client';
import type { LoginRequest, LoginResponse } from '../types/auth';

export const authApi = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const { data } = await apiClient.post<LoginResponse>(
      '/api/auth/login',
      credentials,
    );
    return data;
  },
};
