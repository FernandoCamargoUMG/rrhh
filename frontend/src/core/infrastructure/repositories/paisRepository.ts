/**
 * Repositorio para gestión de países
 */

import { httpClient } from '../api/httpClient';
import type { IPaisRepository } from '@/core/domain/repositories';
import type { Pais, CreatePaisDto, UpdatePaisDto } from '@/core/domain/entities';

export class PaisRepository implements IPaisRepository {
    private readonly basePath = '/paises';

    async getAll(): Promise<Pais[]> {
        return await httpClient.get<Pais[]>(this.basePath);
    }

    async getById(id: number): Promise<Pais> {
        return await httpClient.get<Pais>(`${this.basePath}/${id}`);
    }

    async create(data: CreatePaisDto): Promise<Pais> {
        return await httpClient.post<Pais>(this.basePath, data);
    }

    async update(id: number, data: UpdatePaisDto): Promise<Pais> {
        return await httpClient.put<Pais>(`${this.basePath}/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        await httpClient.delete(`${this.basePath}/${id}`);
    }
}

export const paisRepository = new PaisRepository();
