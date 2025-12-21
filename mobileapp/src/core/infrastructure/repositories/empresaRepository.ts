import { apiClient } from '../api/client';
import type { Empresa } from '../../domain/entities';

class EmpresaRepository {
    async getAll(): Promise<Empresa[]> {
        const response = await apiClient.get<Empresa[]>('/empresas');
        return response.data;
    }
}

export const empresaRepository = new EmpresaRepository();
