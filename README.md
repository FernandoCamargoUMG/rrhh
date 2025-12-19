# README.md - Sistema de Gestión de Recursos Humanos (CRUD)

## Descripción del Proyecto

Este proyecto consiste en un sistema de gestión de colaboradores y empresas para el departamento de Recursos Humanos. Permite registrar y mantener información geográfica (países, departamentos, municipios), empresas y colaboradores, con la posibilidad de que un colaborador pertenezca a una o varias empresas (relación muchos-a-muchos).

El sistema cumple con los siguientes requerimientos principales:

- Mantenimiento (CRUD) de:
  - Países
  - Departamentos
  - Municipios
  - Empresas (con datos como NIT, razón social, nombre comercial, teléfono, correo, ubicación geográfica)
  - Colaboradores (nombre completo, edad, teléfono, correo)
- Asociación de colaboradores a múltiples empresas
- Administrador web para gestión completa
- Aplicación móvil para registro de colaboradores

## Stack Tecnológico

- **Backend**: Laravel 12 (PHP 8.2+)
- **Frontend Web**: React con TypeScript (Vite)
- **Aplicación Móvil**: React Native (con Expo recomendado)
- **Base de Datos**: MySQL 8.0+
- **Autenticación**: Laravel Sanctum (API tokens)
- **ORM**: Eloquent (Laravel)

## Modelo de Datos (Diagrama Entidad-Relación)

```mermaid
erDiagram
    PAIS {
        int id PK
        string nombre
    }
    DEPARTAMENTO {
        int id PK
        string nombre
        int pais_id FK
    }
    MUNICIPIO {
        int id PK
        string nombre
        int departamento_id FK
    }
    EMPRESA {
        int id PK
        string nit UK
        string razon_social
        string nombre_comercial
        string telefono
        string email
        int municipio_id FK
    }
    COLABORADOR {
        int id PK
        string nombre_completo
        int edad
        string telefono
        string email
    }
    COLABORADOR_EMPRESA {
        int colaborador_id PK, FK
        int empresa_id PK, FK
    }

    PAIS ||--o{ DEPARTAMENTO : "contiene"
    DEPARTAMENTO ||--o{ MUNICIPIO : "contiene"
    MUNICIPIO ||--o{ EMPRESA : "ubicada_en"
    EMPRESA }|--|{ COLABORADOR_EMPRESA : "tiene"
    COLABORADOR }|--|{ COLABORADOR_EMPRESA : "pertenece_a"
```