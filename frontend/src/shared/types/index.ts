/**
 * Tipos globales compartidos en toda la aplicación
 */

// ==================== Tipos de Respuesta API ====================

export interface ApiResponse<T> {
    data: T;
    message?: string;
    status: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

export interface ApiError {
    message: string;
    errors?: Record<string, string[]>;
    status: number;
}

// ==================== Tipos de Autenticación ====================

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface AuthTokens {
    access_token: string;
    token_type: string;
    expires_in: number;
    user: AuthUser;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

// ==================== Tipos Comunes ====================

export interface SelectOption {
    value: number | string;
    label: string;
}

export interface FormErrors {
    [key: string]: string | undefined;
}

export enum RequestStatus {
    IDLE = 'idle',
    LOADING = 'loading',
    SUCCESS = 'success',
    ERROR = 'error',
}

export interface AsyncState<T> {
    data: T | null;
    status: RequestStatus;
    error: string | null;
}
