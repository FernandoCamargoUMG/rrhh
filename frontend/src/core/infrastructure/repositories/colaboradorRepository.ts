/**
 * Repositorio para gestión de colaboradores
 */

import { httpClient } from '../api/httpClient';
import type { IColaboradorRepository } from '@/core/domain/repositories';
import type {
    Colaborador,
    CreateColaboradorDto,
    UpdateColaboradorDto,
    AsociarEmpresasDto,
    Empresa,
} from '@/core/domain/entities';

export class ColaboradorRepository implements IColaboradorRepository {
    private readonly basePath = '/colaboradores';

    async getAll(): Promise<Colaborador[]> {
        return await httpClient.get<Colaborador[]>(this.basePath);
    }

    async getById(id: number): Promise<Colaborador> {
        return await httpClient.get<Colaborador>(`${this.basePath}/${id}`);
    }

    async create(data: CreateColaboradorDto): Promise<Colaborador> {
        return await httpClient.post<Colaborador>(this.basePath, data);
    }

    async update(id: number, data: UpdateColaboradorDto): Promise<Colaborador> {
        return await httpClient.put<Colaborador>(`${this.basePath}/${id}`, data);
    }

    async delete(id: number): Promise<void> {
        await httpClient.delete(`${this.basePath}/${id}`);
    }

    async asociarEmpresas(id: number, data: AsociarEmpresasDto): Promise<void> {
        await httpClient.post(`${this.basePath}/${id}/empresas`, data);
    }

    async getEmpresas(id: number): Promise<Empresa[]> {
        return await httpClient.get<Empresa[]>(`${this.basePath}/${id}/empresas`);
    }
}

export const colaboradorRepository = new ColaboradorRepository();
