# 🎨 Frontend - Sistema de Gestión de RRHH

## 📁 Arquitectura del Proyecto

```
frontend/
├── src/
│   ├── app/                        # Configuración global de la aplicación
│   │   ├── providers/              # Providers (Auth, Theme, QueryClient)
│   │   ├── routes/                 # Configuración de rutas
│   │   └── App.tsx                 # Componente raíz
│   │
│   ├── core/                       # Núcleo de la aplicación (Clean Architecture)
│   │   ├── domain/                 # Capa de dominio (lógica de negocio)
│   │   │   ├── entities/           # Entidades y DTOs
│   │   │   ├── repositories/       # Interfaces de repositorios (contratos)
│   │   │   └── use-cases/          # Casos de uso de la aplicación
│   │   │
│   │   └── infrastructure/         # Capa de infraestructura (implementaciones)
│   │       ├── api/                # Cliente HTTP, interceptores
│   │       ├── repositories/       # Implementaciones de repositorios
│   │       └── storage/            # LocalStorage, SessionStorage
│   │
│   ├── features/                   # Módulos por funcionalidad (Feature-Based)
│   │   ├── auth/                   # Autenticación
│   │   │   ├── components/         # Componentes de login, register
│   │   │   ├── hooks/              # useAuth, useLogin
│   │   │   └── pages/              # LoginPage, RegisterPage
│   │   │
│   │   ├── paises/                 # Gestión de países
│   │   ├── departamentos/          # Gestión de departamentos
│   │   ├── municipios/             # Gestión de municipios
│   │   ├── empresas/               # Gestión de empresas
│   │   └── colaboradores/          # Gestión de colaboradores
│   │
│   ├── shared/                     # Recursos compartidos
│   │   ├── components/             # Componentes reutilizables (Button, Input, Table)
│   │   ├── hooks/                  # Custom hooks globales
│   │   ├── utils/                  # Funciones utilitarias
│   │   └── types/                  # Tipos TypeScript globales
│   │
│   ├── assets/                     # Recursos estáticos (imágenes, iconos)
│   └── styles/                     # Estilos globales
│
├── .env                            # Variables de entorno
├── vite.config.ts                  # Configuración de Vite
├── tsconfig.json                   # Configuración de TypeScript
└── package.json                    # Dependencias del proyecto
```

---

## 🏗️ Principios de Arquitectura

### 🎯 Clean Architecture

La aplicación está organizada en **3 capas principales**:

#### 1. **Capa de Dominio** (`core/domain/`)
- **Entidades**: Modelos de datos puros (interfaces TypeScript)
- **Repositorios**: Contratos (interfaces) que definen operaciones
- **Casos de Uso**: Lógica de negocio independiente de la UI

**Características:**
- ✅ Independiente de frameworks
- ✅ No depende de la infraestructura
- ✅ Testeable sin dependencias externas

#### 2. **Capa de Infraestructura** (`core/infrastructure/`)
- **API Client**: Cliente HTTP con interceptores
- **Repositorios**: Implementaciones concretas de las interfaces
- **Storage**: Gestión de localStorage/sessionStorage

**Características:**
- ✅ Implementa las interfaces del dominio
- ✅ Maneja comunicación con servicios externos
- ✅ Puede ser reemplazada sin afectar la lógica de negocio

#### 3. **Capa de Presentación** (`features/`)
- **Componentes React**: UI con hooks y estado
- **Páginas**: Vistas completas de la aplicación
- **Hooks personalizados**: Lógica de UI reutilizable

**Características:**
- ✅ Consume casos de uso y repositorios
- ✅ Solo se preocupa por la interfaz de usuario
- ✅ Desacoplada de la lógica de negocio

---

## 🔧 Principios SOLID Aplicados

### S - Single Responsibility Principle
Cada módulo/clase tiene una única responsabilidad:
- `httpClient.ts`: Solo maneja peticiones HTTP
- `authRepository.ts`: Solo gestiona operaciones de autenticación
- Componentes: Solo renderizan UI

### O - Open/Closed Principle
El código está abierto a extensión pero cerrado a modificación:
- Repositorios implementan interfaces
- Nuevos repositorios sin modificar existentes

### L - Liskov Substitution Principle
Las implementaciones de repositorios son intercambiables:
```typescript
const repo: IPaisRepository = new PaisRepository(); // o MockPaisRepository
```

### I - Interface Segregation Principle
Interfaces específicas en lugar de interfaces grandes:
- `IPaisRepository` solo tiene métodos de países
- No hay interfaces genéricas con métodos innecesarios

### D - Dependency Inversion Principle
Las capas superiores NO dependen de las inferiores:
```typescript
// ✅ Correcto: depende de la interfaz
function usePaises(repository: IPaisRepository) { }

// ❌ Incorrecto: depende de la implementación
function usePaises(repository: PaisRepository) { }
```

---

## 📦 Patrones de Diseño

### 🏭 Repository Pattern
Abstrae el acceso a datos detrás de interfaces:
```typescript
interface IPaisRepository {
  getAll(): Promise<Pais[]>;
  getById(id: number): Promise<Pais>;
  // ...
}
```

### 🎯 Singleton Pattern
Una única instancia de servicios:
```typescript
export const httpClient = new HttpClient(config);
export const authRepository = new AuthRepository();
```

### 🔌 Dependency Injection
Los componentes reciben sus dependencias:
```typescript
const paises = await paisRepository.getAll();
```

---

## 🛠️ Stack Tecnológico

- **⚛️ React 18** - Biblioteca UI
- **📘 TypeScript 5** - Tipado estático
- **⚡ Vite** - Build tool ultra-rápido
- **🎨 CSS/TailwindCSS** - Estilos (a definir)
- **🔄 React Router** - Navegación (próximamente)
- **🔐 JWT** - Autenticación con tokens

---

## 🚀 Configuración Inicial

### Variables de Entorno

Archivo `.env`:
```bash
VITE_API_URL=http://127.0.0.1:8000/api
```

### Path Aliases

Se configuraron alias en `tsconfig.json` y `vite.config.ts`:
```typescript
import { httpClient } from '@/core/infrastructure/api/httpClient';
import type { Pais } from '@/core/domain/entities';
```

---

## 📝 Próximos Pasos

- [ ] Instalar dependencias adicionales (React Router, UI library)
- [ ] Crear componentes base (Button, Input, Table, Modal)
- [ ] Implementar sistema de rutas
- [ ] Desarrollar páginas de autenticación
- [ ] Crear formularios CRUD para cada entidad
- [ ] Implementar manejo de estados global (Context/Zustand)
- [ ] Agregar validaciones de formularios
- [ ] Implementar diseño responsive

---

## 🎨 Convenciones de Código

### Nombres de Archivos
- **Componentes**: `PascalCase.tsx` (ej: `LoginForm.tsx`)
- **Hooks**: `camelCase.ts` con prefijo `use` (ej: `useAuth.ts`)
- **Utilidades**: `camelCase.ts` (ej: `formatDate.ts`)
- **Tipos**: `camelCase.ts` o `index.ts`

### Estructura de Imports
```typescript
// 1. Librerías externas
import { useState } from 'react';

// 2. Alias @/ (internos del proyecto)
import { httpClient } from '@/core/infrastructure/api/httpClient';
import type { Pais } from '@/core/domain/entities';

// 3. Imports relativos
import { Button } from './Button';
```

### Tipado TypeScript
```typescript
// ✅ Siempre tipar funciones y propiedades
interface Props {
  title: string;
  onSubmit: (data: FormData) => void;
}

export function MyComponent({ title, onSubmit }: Props) {
  // ...
}
```

---

## 🧪 Testing (Próximamente)

- **Vitest** - Unit testing
- **React Testing Library** - Component testing
- **MSW** - Mock API responses

---

## 📚 Recursos

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://www.digitalocean.com/community/conceptual-articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design)
