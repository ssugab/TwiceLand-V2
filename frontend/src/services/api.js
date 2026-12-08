import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { Accept: 'application/json' },
    timeout: 10000,
});

// Global error interceptor (istilah: middleware di frontend)
api.interceptors.response.use(
    (res) => res,
    (err) => {
        console.error('[API]', err.response?.status, err.message);
        return Promise.reject(err);
    }
);