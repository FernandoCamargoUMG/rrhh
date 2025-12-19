<div align="center">

# 👥 Sistema de Gestión de Recursos Humanos

### Plataforma completa para administración de colaboradores y empresas

[![Laravel](https://img.shields.io/badge/Laravel-12.x-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React Native](https://img.shields.io/badge/React_Native-Latest-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com)

</div>

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Características](#-características)
- [Stack Tecnológico](#-stack-tecnológico)
- [Modelo de Datos](#-modelo-de-datos)
- [Instalación](#-instalación)
- [API Endpoints](#-api-endpoints)
- [Progreso del Proyecto](#-progreso-del-proyecto)
- [Contribuir](#-contribuir)

---

## 📖 Descripción

Sistema integral de gestión de **colaboradores y empresas** para el departamento de Recursos Humanos. Permite mantener información geográfica jerárquica (países, departamentos, municipios), gestionar empresas con sus datos fiscales y operativos, y administrar colaboradores con la capacidad de asociarlos a múltiples empresas mediante relaciones **muchos-a-muchos**.

### 🎯 Propósito

Facilitar el registro, seguimiento y administración de:
- 🌍 Información geográfica (Países → Departamentos → Municipios)
- 🏢 Empresas con datos completos (NIT, razón social, contacto, ubicación)
- 👤 Colaboradores con perfil completo
- 🔗 Relaciones colaborador-empresa (un colaborador puede trabajar en varias empresas)

---

## ✨ Características

### 🔧 Funcionalidades Principales

| Módulo | Descripción |
|--------|-------------|
| **🌎 Países** | Registro y gestión de países |
| **🏛️ Departamentos** | Estados/provincias vinculados a países |
| **🏘️ Municipios** | Ciudades/municipios vinculados a departamentos |
| **🏢 Empresas** | Gestión completa con NIT, razón social, nombre comercial, contacto |
| **👥 Colaboradores** | Perfiles de empleados con datos personales y de contacto |
| **🔗 Asociaciones** | Vinculación flexible colaborador ↔ empresa (muchos a muchos) |

### 🎨 Interfaces

- **💻 Panel Web Administrativo**: Gestión completa del sistema (React + TypeScript)
- **📱 Aplicación Móvil**: Registro rápido de colaboradores (React Native)
- **🔌 API RESTful**: Backend robusto con Laravel 12

---

## 🛠️ Stack Tecnológico

### Backend
```
🐘 PHP 8.2+
🎯 Laravel 12.x
🔐 Laravel Sanctum (Autenticación API)
📊 Eloquent ORM
```

### Frontend Web
```
⚛️ React 18
📘 TypeScript 5
⚡ Vite (Build Tool)
```

### Aplicación Móvil
```
📱 React Native
🚀 Expo (Recomendado)
```

### Base de Datos
```
🗄️ MySQL 8.0+
```

### Herramientas de Desarrollo
```
📦 Composer (Dependencias PHP)
📦 npm/yarn (Dependencias JavaScript)
🔄 Git (Control de versiones)
```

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

### 📊 Estructura de Tablas

#### 🌍 Tabla: `paises`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | bigint | Clave primaria |
| `nombre` | varchar(100) | Nombre del país |
| `created_at` | timestamp | Fecha de creación |
| `updated_at` | timestamp | Fecha de actualización |

#### 🏛️ Tabla: `departamentos`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | bigint | Clave primaria |
| `nombre` | varchar(100) | Nombre del departamento |
| `pais_id` | bigint | FK → paises.id |
| `created_at` | timestamp | Fecha de creación |
| `updated_at` | timestamp | Fecha de actualización |

#### 🏘️ Tabla: `municipios`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | bigint | Clave primaria |
| `nombre` | varchar(100) | Nombre del municipio |
| `departamento_id` | bigint | FK → departamentos.id |
| `created_at` | timestamp | Fecha de creación |
| `updated_at` | timestamp | Fecha de actualización |

#### 🏢 Tabla: `empresas`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | bigint | Clave primaria |
| `nit` | varchar(50) | Número de identificación tributaria (único) |
| `razon_social` | varchar(200) | Razón social de la empresa |
| `nombre_comercial` | varchar(200) | Nombre comercial |
| `telefono` | varchar(20) | Teléfono de contacto |
| `email` | varchar(150) | Correo electrónico |
| `municipio_id` | bigint | FK → municipios.id |
| `created_at` | timestamp | Fecha de creación |
| `updated_at` | timestamp | Fecha de actualización |

#### 👤 Tabla: `colaboradores`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | bigint | Clave primaria |
| `nombre_completo` | varchar(200) | Nombre completo del colaborador |
| `edad` | int | Edad (mínimo 18) |
| `telefono` | varchar(20) | Teléfono de contacto |
| `email` | varchar(150) | Correo electrónico |
| `created_at` | timestamp | Fecha de creación |
| `updated_at` | timestamp | Fecha de actualización |

#### 🔗 Tabla: `colaborador_empresa` (Pivote)
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `colaborador_id` | bigint | FK → colaboradores.id (PK compuesta) |
| `empresa_id` | bigint | FK → empresas.id (PK compuesta) |

---

## 🚀 Instalación

### Prerrequisitos

- PHP 8.2 o superior
- Composer
- Node.js 18+ y npm/yarn
- MySQL 8.0+
- Git

### Backend (Laravel)

```bash
# Clonar el repositorio
git clone https://github.com/FernandoCamargoUMG/rrhh.git
cd rrhh/backend

# Instalar dependencias
composer install

# Copiar archivo de configuración
cp .env.example .env

# Generar clave de aplicación
php artisan key:generate

# Configurar base de datos en .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=rrhh
# DB_USERNAME=root
# DB_PASSWORD=

# Ejecutar migraciones
php artisan migrate

# Poblar base de datos con datos de prueba
php artisan db:seed

# Iniciar servidor de desarrollo
php artisan serve
```

El servidor estará disponible en: `http://127.0.0.1:8000`

### Frontend Web (React + TypeScript)

```bash
# Navegar a la carpeta frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Aplicación Móvil (React Native)

```bash
# Navegar a la carpeta mobile
cd mobile

# Instalar dependencias
npm install

# Iniciar con Expo
npx expo start
```

---

## 🔌 API Endpoints

### Base URL
```
http://127.0.0.1:8000/api
```

### 🌍 Países

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/paises` | Listar todos los países |
| `POST` | `/paises` | Crear nuevo país |
| `GET` | `/paises/{id}` | Obtener país específico |
| `PUT` | `/paises/{id}` | Actualizar país |
| `DELETE` | `/paises/{id}` | Eliminar país |

### 🏛️ Departamentos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/departamentos` | Listar todos los departamentos |
| `POST` | `/departamentos` | Crear nuevo departamento |
| `GET` | `/departamentos/{id}` | Obtener departamento específico |
| `PUT` | `/departamentos/{id}` | Actualizar departamento |
| `DELETE` | `/departamentos/{id}` | Eliminar departamento |

### 🏘️ Municipios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/municipios` | Listar todos los municipios |
| `POST` | `/municipios` | Crear nuevo municipio |
| `GET` | `/municipios/{id}` | Obtener municipio específico |
| `PUT` | `/municipios/{id}` | Actualizar municipio |
| `DELETE` | `/municipios/{id}` | Eliminar municipio |

### 🏢 Empresas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/empresas` | Listar todas las empresas |
| `POST` | `/empresas` | Crear nueva empresa |
| `GET` | `/empresas/{id}` | Obtener empresa específica |
| `PUT` | `/empresas/{id}` | Actualizar empresa |
| `DELETE` | `/empresas/{id}` | Eliminar empresa |

### 👥 Colaboradores

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/colaboradores` | Listar todos los colaboradores |
| `POST` | `/colaboradores` | Crear nuevo colaborador |
| `GET` | `/colaboradores/{id}` | Obtener colaborador específico |
| `PUT` | `/colaboradores/{id}` | Actualizar colaborador |
| `DELETE` | `/colaboradores/{id}` | Eliminar colaborador |
| `POST` | `/colaboradores/{id}/empresas` | Asociar empresas a colaborador |
| `GET` | `/colaboradores/{id}/empresas` | Obtener empresas de un colaborador |

### 📝 Ejemplo de Requests

#### Crear Empresa
```json
POST /api/empresas
Content-Type: application/json

{
  "nit": "12345678-9",
  "razon_social": "Tecnología Avanzada S.A.",
  "nombre_comercial": "TechAdvance",
  "telefono": "2334-5678",
  "email": "info@techadvance.com",
  "municipio_id": 1
}
```

#### Asociar Empresas a Colaborador
```json
POST /api/colaboradores/1/empresas
Content-Type: application/json

{
  "empresa_ids": [1, 2, 3]
}
```

---

## 📊 Progreso del Proyecto

### ✅ Completado

- [x] Configuración inicial de Laravel 12
- [x] Modelos Eloquent con relaciones
- [x] Migraciones de base de datos
- [x] Seeders con datos de prueba
- [x] Controladores API con validaciones
- [x] Rutas API RESTful
- [x] CRUD completo para todas las entidades
- [x] Relación muchos-a-muchos colaborador-empresa
- [x] Documentación de API

### 🚧 En Progreso

- [ ] Autenticación con Laravel Sanctum
- [ ] Frontend Web con React + TypeScript
- [ ] Aplicación móvil con React Native
- [ ] Tests unitarios y de integración
- [ ] Documentación de despliegue

### 📈 Estado General

| Componente | Progreso |
|-----------|----------|
| Backend API | ![100%](https://progress-bar.dev/100) |
| Autenticación | ![10%](https://progress-bar.dev/10) |
| Frontend Web | ![0%](https://progress-bar.dev/0) |
| App Móvil | ![0%](https://progress-bar.dev/0) |
| **Total** | ![35%](https://progress-bar.dev/35) |

---

## 📚 Documentación Adicional

- [API_TESTS.md](backend/API_TESTS.md) - Guía completa de pruebas de endpoints
- [api-tests.http](backend/api-tests.http) - Colección REST Client para VS Code

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es de uso educativo.

---

## 👨‍💻 Autor

**Fernando Camargo**
- GitHub: [@FernandoCamargoUMG](https://github.com/FernandoCamargoUMG)

---

<div align="center">

**⭐ Si este proyecto te fue útil, considera darle una estrella ⭐**

Hecho con ❤️ para el curso de Desarrollo de Aplicaciones

</div>