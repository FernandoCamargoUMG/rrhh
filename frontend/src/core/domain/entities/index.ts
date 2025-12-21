/**
 * Entidades del dominio - Representan los modelos de negocio
 * Estas clases son independientes de la infraestructura
 */

export interface Pais {
    id: number;
    nombre: string;
    created_at?: string;
    updated_at?: string;
}

export interface Departamento {
    id: number;
    nombre: string;
    pais_id: number;
    pais?: Pais;
    created_at?: string;
    updated_at?: string;
}

export interface Municipio {
    id: number;
    nombre: string;
    departamento_id: number;
    departamento?: Departamento;
    created_at?: string;
    updated_at?: string;
}

export interface Empresa {
    id: number;
    nit: string;
    razon_social: string;
    nombre_comercial: string;
    telefono: string;
    email: string;
    municipio_id: number;
    municipio?: Municipio;
    created_at?: string;
    updated_at?: string;
}

export interface Colaborador {
    id: number;
    nombre_completo: string;
    edad: number;
    telefono: string;
    email: string;
    empresas?: Empresa[];
    created_at?: string;
    updated_at?: string;
}

// ==================== DTOs (Data Transfer Objects) ====================

export interface CreatePaisDto {
    nombre: string;
}

export interface UpdatePaisDto {
    nombre: string;
}

export interface CreateDepartamentoDto {
    nombre: string;
    pais_id: number;
}

export interface UpdateDepartamentoDto {
    nombre: string;
    pais_id: number;
}

export interface CreateMunicipioDto {
    nombre: string;
    departamento_id: number;
}

export interface UpdateMunicipioDto {
    nombre: string;
    departamento_id: number;
}

export interface CreateEmpresaDto {
    nit: string;
    razon_social: string;
    nombre_comercial: string;
    telefono: string;
    email: string;
    municipio_id: number;
}

export interface UpdateEmpresaDto {
    nit: string;
    razon_social: string;
    nombre_comercial: string;
    telefono: string;
    email: string;
    municipio_id: number;
}

export interface CreateColaboradorDto {
    nombre_completo: string;
    edad: number;
    telefono: string;
    email: string;
}

export interface UpdateColaboradorDto {
    nombre_completo: string;
    edad: number;
    telefono: string;
    email: string;
}

export interface AsociarEmpresasDto {
    empresa_ids: number[];
}
