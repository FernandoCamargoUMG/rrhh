/**
 * Repositorio para gestión de departamentos
 */

import { httpClient } from '../api/httpClient';
import type { IDepartamentoRepository } from '@/core/domain/repositories';
import type { Departamento, CreateDepartamentoDto, UpdateDepartamentoDto } from '@/core/domain/entities';

export class DepartamentoRepository implements IDepartamentoRepository {
    private readonly basePath = '/departamentos';

    async getAll(): Promise<Departamento[]> {
        return await httpClient.get<Departamento[]>(this.basePath);
    }

    async getById(id: number): Promise<Departamento> {
        return await httpClient.get<Departamento>(`${this.basePath}/${id}`);
    }

    async create(data: CreateDepartamentoDto): Promise<Departamento> {
        return await httpClient.post<Departamento>(this.basePath, data);
    }

    async update(id: number, data: UpdateDepartamentoDto): Promise<Departamento> {
        return await httpClient.put<Departamento>(`${this.basePath}/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        await httpClient.delete(`${this.basePath}/${id}`);
    }
}

export const departamentoRepository = new DepartamentoRepository();
