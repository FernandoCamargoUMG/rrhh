/**
 * Entidades del dominio
 */

export interface Pais {
    id: number;
    nombre: string;
}

export interface Departamento {
    id: number;
    nombre: string;
    pais_id: number;
    pais?: Pais;
}

export interface Municipio {
    id: number;
    nombre: string;
    departamento_id: number;
    departamento?: Departamento;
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
}

export interface Colaborador {
    id: number;
    nombre_completo: string;
    edad: number;
    telefono: string;
    email: string;
    empresa_id: number;
    empresa?: Empresa;
}

export interface CreateColaboradorDto {
    nombre_completo: string;
    edad: number;
    telefono: string;
    email: string;
    empresa_id: number;
}

export interface User {
    id: number;
    name: string;
    email: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

export interface AuthResponse {
    access_token: string;
    token_type: string;
    expires_in: number;
    user: User;
}
