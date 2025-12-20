/**
 * Interfaces de repositorios (Contratos)
 * Define qué métodos debe implementar cada repositorio
 * Principio de Inversión de Dependencias (SOLID)
 */

import type {
  Pais,
  CreatePaisDto,
  UpdatePaisDto,
  Departamento,
  CreateDepartamentoDto,
  UpdateDepartamentoDto,
  Municipio,
  CreateMunicipioDto,
  UpdateMunicipioDto,
  Empresa,
  CreateEmpresaDto,
  UpdateEmpresaDto,
  Colaborador,
  CreateColaboradorDto,
  UpdateColaboradorDto,
  AsociarEmpresasDto,
} from '../entities';

import type { LoginCredentials, RegisterData, AuthTokens, AuthUser } from '@/shared/types';

// ==================== Repository Base ====================

export interface BaseRepository<T, CreateDto, UpdateDto> {
  getAll(): Promise<T[]>;
  getById(id: number): Promise<T>;
  create(data: CreateDto): Promise<T>;
  update(id: number, data: UpdateDto): Promise<T>;
  delete(id: number): Promise<void>;
}

// ==================== Auth Repository ====================

export interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<AuthTokens>;
  register(data: RegisterData): Promise<AuthTokens>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<AuthUser>;
  refreshToken(): Promise<AuthTokens>;
}

// ==================== Entity Repositories ====================

export interface IPaisRepository extends BaseRepository<Pais, CreatePaisDto, UpdatePaisDto> {}

export interface IDepartamentoRepository extends BaseRepository<Departamento, CreateDepartamentoDto, UpdateDepartamentoDto> {}

export interface IMunicipioRepository extends BaseRepository<Municipio, CreateMunicipioDto, UpdateMunicipioDto> {}

export interface IEmpresaRepository extends BaseRepository<Empresa, CreateEmpresaDto, UpdateEmpresaDto> {}

export interface IColaboradorRepository extends BaseRepository<Colaborador, CreateColaboradorDto, UpdateColaboradorDto> {
  asociarEmpresas(id: number, data: AsociarEmpresasDto): Promise<void>;
  getEmpresas(id: number): Promise<Empresa[]>;
}
