import axios from 'axios';
import useAuthStore from '../store/authStore';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api', timeout: 60000 });
api.interceptors.request.use(config => {
    const token = useAuthStore.getState().token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});
api.interceptors.response.use(respuesta => respuesta, error => {
    const token = useAuthStore.getState().token;
    if (error.response?.status === 401 && token && error.config?.headers?.Authorization === `Bearer ${token}`) {
        useAuthStore.getState().cerrarSesion();
    }
    return Promise.reject(error);
});
export default api;
