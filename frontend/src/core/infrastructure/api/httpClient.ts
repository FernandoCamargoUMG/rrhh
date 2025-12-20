/**
 * Cliente HTTP base - Singleton para realizar peticiones a la API
 * Implementa interceptores para manejo de tokens y errores
 */

import type { ApiError } from '@/shared/types';
import { storageService, STORAGE_KEYS } from '@/core/infrastructure/storage/sessionStorage';

export interface HttpClientConfig {
    baseURL: string;
    timeout?: number;
    headers?: Record<string, string>;
}

export interface RequestConfig {
    headers?: Record<string, string>;
    params?: Record<string, string | number>;
}

class HttpClient {
    private baseURL: string;
    private timeout: number;
    private defaultHeaders: Record<string, string>;

    constructor(config: HttpClientConfig) {
        this.baseURL = config.baseURL;
        this.timeout = config.timeout || 30000;
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...config.headers,
        };
    }

    private getHeaders(customHeaders?: Record<string, string>): Record<string, string> {
        const token = storageService.getItem<string>(STORAGE_KEYS.ACCESS_TOKEN);
        const headers = { ...this.defaultHeaders, ...customHeaders };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        return headers;
    }

    private async handleResponse<T>(response: Response): Promise<T> {
        if (!response.ok) {
            const error: ApiError = await response.json().catch(() => ({
                message: 'Error desconocido',
                status: response.status,
            }));
            throw error;
        }

        // Si la respuesta es 204 No Content, devolver null
        if (response.status === 204) {
            return null as T;
        }

        return response.json();
    }

    private buildURL(endpoint: string, params?: Record<string, string | number>): string {
        const url = new URL(`${this.baseURL}${endpoint}`);

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                url.searchParams.append(key, String(value));
            });
        }

        return url.toString();
    }

    async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(this.buildURL(endpoint, config?.params), {
                method: 'GET',
                headers: this.getHeaders(config?.headers),
                signal: controller.signal,
            });

            return await this.handleResponse<T>(response);
        } finally {
            clearTimeout(timeoutId);
        }
    }

    async post<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(this.buildURL(endpoint, config?.params), {
                method: 'POST',
                headers: this.getHeaders(config?.headers),
                body: data ? JSON.stringify(data) : undefined,
                signal: controller.signal,
            });

            return await this.handleResponse<T>(response);
        } finally {
            clearTimeout(timeoutId);
        }
    }

    async put<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(this.buildURL(endpoint, config?.params), {
                method: 'PUT',
                headers: this.getHeaders(config?.headers),
                body: data ? JSON.stringify(data) : undefined,
                signal: controller.signal,
            });

            return await this.handleResponse<T>(response);
        } finally {
            clearTimeout(timeoutId);
        }
    }

    async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(this.buildURL(endpoint, config?.params), {
                method: 'DELETE',
                headers: this.getHeaders(config?.headers),
                signal: controller.signal,
            });

            return await this.handleResponse<T>(response);
        } finally {
            clearTimeout(timeoutId);
        }
    }
}

// Exportar instancia única (Singleton)
export const httpClient = new HttpClient({
    baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
    timeout: 30000,
});
