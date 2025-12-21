import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Backend Laravel corriendo en http://127.0.0.1:8000
const API_URL = 'http://10.0.2.2:8000/api'; // Emulador Android (Medium Phone API 36)
// const API_URL = 'http://localhost:8000/api'; // Para iOS simulator o web
// const API_URL = 'http://TU_IP:8000/api'; // Para dispositivo físico en red local

export const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Interceptor para agregar el token a cada request
apiClient.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar errores de autenticación
apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (error.response?.status === 401) {
            await AsyncStorage.removeItem('token');
            await AsyncStorage.removeItem('user');
            // Aquí podrías navegar al login si tienes acceso a la navegación
        }
        return Promise.reject(error);
    }
);
