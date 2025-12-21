/**
 * Repositorio para gestión de municipios
 */

import { httpClient } from '../api/httpClient';
import type { IMunicipioRepository } from '@/core/domain/repositories';
import type { Municipio, CreateMunicipioDto, UpdateMunicipioDto } from '@/core/domain/entities';

export class MunicipioRepository implements IMunicipioRepository {
    private readonly basePath = '/municipios';

    async getAll(): Promise<Municipio[]> {
        return await httpClient.get<Municipio[]>(this.basePath);
    }

    async getById(id: number): Promise<Municipio> {
        return await httpClient.get<Municipio>(`${this.basePath}/${id}`);
    }

    async create(data: CreateMunicipioDto): Promise<Municipio> {
        return await httpClient.post<Municipio>(this.basePath, data);
    }

    async update(id: number, data: UpdateMunicipioDto): Promise<Municipio> {
        return await httpClient.put<Municipio>(`${this.basePath}/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        await httpClient.delete(`${this.basePath}/${id}`);
    }
}

export const municipioRepository = new MunicipioRepository();
