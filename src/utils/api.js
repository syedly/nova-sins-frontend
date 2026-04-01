import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

api.interceptors.request.use(
    (config) => {
        // 1. Get the token (check both common keys)
        const token = localStorage.getItem('token') || localStorage.getItem('access');

        if (token) {
            // 2. Ensure the prefix matches your Django settings
            // If using rest_framework.authentication.TokenAuthentication:
            config.headers.Authorization = `Token ${token}`;

            // Note: If you ever switch to JWT, change 'Token' to 'Bearer'
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. Add a Response Interceptor to catch 401s globally
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            console.warn("Unauthorized! Redirecting to login...");
            localStorage.removeItem('token');
            localStorage.removeItem('access');
            // Optional: window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;