// src/services/authService.ts
import httpClient from '@/lib/httpClient';
import { AuthFormInputs } from '@/lib/validation';

interface AuthResponse {
    accessToken: string;
    // NestJS might also return user data here
    user: { email: string; id: string; name?: string };
}

export const authService = {
    // POST to /auth/register
    async register(data: AuthFormInputs): Promise<AuthResponse> {
        const response = await httpClient.post<AuthResponse>('/auth/register', data);
        return response.data;
    },

    // POST to /auth/login
    async login(data: AuthFormInputs): Promise<AuthResponse> {
        const response = await httpClient.post<AuthResponse>('/auth/login', data);
        return response.data;
    },

    // Saves the JWT token for use by the httpClient interceptor
    saveToken: (token: string) => {
        // We switch from 'APP_API_KEY' to the 'JWT_ACCESS_TOKEN'
        localStorage.setItem('JWT_ACCESS_TOKEN', token);
    },

    // Clears the token for logout
    removeToken: () => {
        localStorage.removeItem('JWT_ACCESS_TOKEN');
    }
};