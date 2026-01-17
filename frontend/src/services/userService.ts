import httpClient from '@/lib/httpClient';

// Define expected types (mirroring backend DTOs/Entities)
export interface User {
    id: string;
    email: string;
    name: string;
}

export const userService = {
    // GET /users
    async getAllUsers(): Promise<User[]> {
        const response = await httpClient.get<User[]>('/users');
        return response.data;
    },

    // POST /users/register
    async registerUser(userData: any): Promise<User> {
        const response = await httpClient.post<User>('/auth/register', userData);
        return response.data;
    },

    // ... other user-related API calls
};