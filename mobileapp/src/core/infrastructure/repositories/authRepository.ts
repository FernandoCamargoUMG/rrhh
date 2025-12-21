import { apiClient } from '../api/client';
import type { LoginDto, AuthResponse } from '../../domain/entities';
import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthRepository {
    async login(credentials: LoginDto): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
        
        // Guardar token y usuario
        await AsyncStorage.setItem('token', response.data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
        
        return response.data;
    }

    async logout(): Promise<void> {
        try {
            await apiClient.post('/auth/logout');
        } finally {
            await AsyncStorage.removeItem('token');
            await AsyncStorage.removeItem('user');
        }
    }

    async getCurrentUser() {
        const userString = await AsyncStorage.getItem('user');
        return userString ? JSON.parse(userString) : null;
    }

    async isAuthenticated(): Promise<boolean> {
        const token = await AsyncStorage.getItem('token');
        return !!token;
    }
}

export const authRepository = new AuthRepository();
