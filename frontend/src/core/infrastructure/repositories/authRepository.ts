/**
 * Implementación del repositorio de autenticación
 * Comunica con la API para operaciones de autenticación
 */

import { httpClient } from '../api/httpClient';
import { storageService, STORAGE_KEYS } from '../storage/sessionStorage';
import type { IAuthRepository } from '@/core/domain/repositories';
import type { LoginCredentials, RegisterData, AuthTokens, AuthUser } from '@/shared/types';

export class AuthRepository implements IAuthRepository {
    private readonly basePath = '/auth';

    async login(credentials: LoginCredentials): Promise<AuthTokens> {
        const response = await httpClient.post<AuthTokens>(
            `${this.basePath}/login`,
            credentials
        );

        // Guardar token y usuario en localStorage
        storageService.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.access_token);
        storageService.setItem(STORAGE_KEYS.USER, response.user);

        return response;
    }

    async register(data: RegisterData): Promise<AuthTokens> {
        const response = await httpClient.post<AuthTokens>(
            `${this.basePath}/register`,
            data
        );

        // Guardar token y usuario en localStorage
        storageService.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.access_token);
        storageService.setItem(STORAGE_KEYS.USER, response.user);

        return response;
    }

    async logout(): Promise<void> {
        try {
            await httpClient.post(`${this.basePath}/logout`);
        } finally {
            // Limpiar storage incluso si falla la petición
            storageService.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
            storageService.removeItem(STORAGE_KEYS.USER);
        }
    }

    async getCurrentUser(): Promise<AuthUser> {
        const response = await httpClient.get<AuthUser>(`${this.basePath}/me`);
        storageService.setItem(STORAGE_KEYS.USER, response);
        return response;
    }

    async refreshToken(): Promise<AuthTokens> {
        const response = await httpClient.post<AuthTokens>(
            `${this.basePath}/refresh`
        );

        storageService.setItem(STORAGE_KEYS.ACCESS_TOKEN, response.access_token);
        storageService.setItem(STORAGE_KEYS.USER, response.user);

        return response;
    }

    // Método auxiliar para verificar si hay sesión activa
    isAuthenticated(): boolean {
        return storageService.getItem<string>(STORAGE_KEYS.ACCESS_TOKEN) !== null;
    }

    // Obtener usuario del storage (sin hacer petición)
    getStoredUser(): AuthUser | null {
        return storageService.getItem<AuthUser>(STORAGE_KEYS.USER);
    }
}

// Exportar instancia única (Singleton)
export const authRepository = new AuthRepository();
