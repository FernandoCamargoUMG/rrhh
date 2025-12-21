/**
 * Servicio de almacenamiento en sesión
 * Abstracción sobre sessionStorage con manejo de errores y tipado
 * Los datos se eliminan automáticamente al cerrar el navegador
 */

export interface StorageService {
    getItem<T>(key: string): T | null;
    setItem<T>(key: string, value: T): void;
    removeItem(key: string): void;
    clear(): void;
}

class SessionStorageService implements StorageService {
    getItem<T>(key: string): T | null {
        try {
            const item = sessionStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error al obtener ${key} de sessionStorage:`, error);
            return null;
        }
    }

    setItem<T>(key: string, value: T): void {
        try {
            sessionStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error al guardar ${key} en sessionStorage:`, error);
        }
    }

    removeItem(key: string): void {
        try {
            sessionStorage.removeItem(key);
        } catch (error) {
            console.error(`Error al eliminar ${key} de sessionStorage:`, error);
        }
    }

    clear(): void {
        try {
            sessionStorage.clear();
        } catch (error) {
            console.error('Error al limpiar sessionStorage:', error);
        }
    }
}

export const storageService = new SessionStorageService();

// Keys específicas para el almacenamiento
export const STORAGE_KEYS = {
    ACCESS_TOKEN: 'access_token',
    REFRESH_TOKEN: 'refresh_token',
    USER: 'user',
    THEME: 'theme',
} as const;
