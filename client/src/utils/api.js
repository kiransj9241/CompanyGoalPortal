import axios from 'axios';

const isProd = window.location.hostname !== 'localhost';
const BASE_URL = isProd
    ? 'https://companygoalportal.onrender.com/api'
    : 'http://localhost:5000/api';

let rawBaseUrl = import.meta.env.VITE_API_URL || BASE_URL;

// Ensure baseURL ends with /api
if (!rawBaseUrl.endsWith('/api') && !rawBaseUrl.endsWith('/api/')) {
    rawBaseUrl = rawBaseUrl.replace(/\/$/, '') + '/api';
}

const api = axios.create({
    baseURL: rawBaseUrl,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
