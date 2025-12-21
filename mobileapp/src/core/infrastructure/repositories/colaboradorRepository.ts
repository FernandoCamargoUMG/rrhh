import { apiClient } from '../api/client';
import type { Colaborador, CreateColaboradorDto } from '../../domain/entities';

class ColaboradorRepository {
    async getAll(): Promise<Colaborador[]> {
        const response = await apiClient.get<Colaborador[]>('/colaboradores');
        return response.data;
    }

    async getById(id: number): Promise<Colaborador> {
        const response = await apiClient.get<Colaborador>(`/colaboradores/${id}`);
        return response.data;
    }

    async create(data: CreateColaboradorDto): Promise<Colaborador> {
        const response = await apiClient.post<Colaborador>('/colaboradores', data);
        return response.data;
    }

    async update(id: number, data: Partial<CreateColaboradorDto>): Promise<Colaborador> {
        const response = await apiClient.put<Colaborador>(`/colaboradores/${id}`, data);
        return response.data;
    }

    async delete(id: number): Promise<void> {
        await apiClient.delete(`/colaboradores/${id}`);
    }
}

export const colaboradorRepository = new ColaboradorRepository();
