/**
 * Repositorio para gestión de empresas
 */

import { httpClient } from '../api/httpClient';
import type { IEmpresaRepository } from '@/core/domain/repositories';
import type { Empresa, CreateEmpresaDto, UpdateEmpresaDto } from '@/core/domain/entities';

export class EmpresaRepository implements IEmpresaRepository {
    private readonly basePath = '/empresas';

    async getAll(): Promise<Empresa[]> {
        return await httpClient.get<Empresa[]>(this.basePath);
    }

    async getById(id: number): Promise<Empresa> {
        return await httpClient.get<Empresa>(`${this.basePath}/${id}`);
    }

    async create(data: CreateEmpresaDto): Promise<Empresa> {
        return await httpClient.post<Empresa>(this.basePath, data);
    }

    async update(id: number, data: UpdateEmpresaDto): Promise<Empresa> {
        return await httpClient.put<Empresa>(`${this.basePath}/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        await httpClient.delete(`${this.basePath}/${id}`);
    }
}

export const empresaRepository = new EmpresaRepository();
