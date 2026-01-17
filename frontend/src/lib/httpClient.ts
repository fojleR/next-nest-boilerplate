import axios, { AxiosInstance, AxiosError } from 'axios';

// Get API URL from environment variables
const API_URL = process.env.NEXT_PUBLIC_API_URL;
const getApiKey = () => localStorage.getItem('APP_API_KEY');
const getJwtToken = () => localStorage.getItem('JWT_ACCESS_TOKEN');

if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not defined in .env.local');
}

const httpClient: AxiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Crucial for sending cookies/JWTs back to NestJS
});

// --- Interceptors for Auth and Error Handling ---
httpClient.interceptors.request.use((config) => {
    const token = getJwtToken(); // Retrieve JWT token

    // 1. If a JWT token exists, attach it as a Bearer token
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // NOTE: This replaces the 'X-API-KEY' logic
    return config;
});

httpClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        // Handle specific NestJS errors (e.g., 401 Unauthorized, 403 Forbidden)
        if (error.response?.status === 401) {
            console.error('Authentication expired or invalid.');
            // Redirect user to login page here (using Next.js router)
        }
        // Propagate the error for component-level handling
        return Promise.reject(error.response?.data || error);
    }
);

export default httpClient;