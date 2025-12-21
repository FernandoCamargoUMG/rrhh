# Frontend - Sistema de Gestión de RRHH

Sistema web moderno para la gestión integral de recursos humanos, desarrollado con React, TypeScript, Vite y Tailwind CSS.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-38B2AC?logo=tailwind-css)

---

## Tabla de Contenidos

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Módulos Implementados](#módulos-implementados)
- [Componentes Reutilizables](#componentes-reutilizables)
- [Scripts Disponibles](#scripts-disponibles)
- [Tecnologías](#tecnologías)
- [Solución de Problemas](#solución-de-problemas)

---

## Características

- **Autenticación JWT** - Login seguro con tokens
- **Dashboard Interactivo** - Panel de control con estadísticas en tiempo real
- **Gestión de Ubicaciones** - CRUD completo de países, departamentos y municipios
- **Gestión de Empresas** - Administración de empresas del sistema
- **Gestión de Colaboradores** - Control de empleados con fotografías
- **Asociaciones** - Vinculación de colaboradores con empresas
- **Búsqueda en Tiempo Real** - Filtros dinámicos en todas las tablas
- **Modo Oscuro** - Interfaz adaptada con tema dark
- **Responsive Design** - Adaptable a todos los dispositivos
- **Validaciones** - Formularios con validación en tiempo real
- **Manejo de Errores** - Sistema robusto de manejo de errores

---

## Arquitectura

El proyecto sigue los principios de **Clean Architecture** y **Feature-Based Structure**:

```
src/
├── app/                    # Configuración global de la aplicación
│   ├── providers/          # Context Providers (Auth)
│   ├── routes/             # Configuración de rutas
│   └── layouts/            # Layouts principales (MainLayout)
│
├── core/                   # Núcleo de la aplicación
│   ├── domain/             # Lógica de negocio
│   │   ├── entities/       # Interfaces y tipos de dominio
│   │   └── repositories/   # Contratos de repositorios
│   └── infrastructure/     # Implementaciones
│       ├── api/            # Cliente HTTP (axios)
│       └── repositories/   # Implementación de repositorios
│
├── features/               # Módulos por funcionalidad
│   ├── auth/               # Autenticación
│   ├── dashboard/          # Panel principal
│   ├── paises/             # Gestión de países
│   ├── departamentos/      # Gestión de departamentos
│   ├── municipios/         # Gestión de municipios
│   ├── empresas/           # Gestión de empresas
│   ├── colaboradores/      # Gestión de colaboradores
│   └── asociaciones/       # Asociaciones empresa-colaborador
│
└── shared/                 # Recursos compartidos
    ├── components/         # Componentes UI reutilizables
    ├── hooks/              # Custom hooks
    ├── types/              # Tipos TypeScript globales
    └── utils/              # Funciones utilitarias
```

### Principios de Diseño

- **Clean Architecture**: Separación clara entre dominio e infraestructura
- **SOLID**: Código mantenible y escalable
- **DRY**: Componentes reutilizables
- **Responsabilidad Única**: Cada módulo tiene un propósito específico

---

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** >= 18.0.0 (recomendado: 20.x LTS)
- **npm** >= 9.0.0 o **pnpm** >= 8.0.0
- **Backend Laravel** funcionando en `http://127.0.0.1:8000`

### Verificar instalación:

```bash
node --version   # v20.x.x
npm --version    # 9.x.x
```

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/FernandoCamargoUMG/rrhh.git
cd rrhh/frontend
```

### 2. Instalar dependencias

```bash
npm install
```

O si prefieres pnpm:

```bash
pnpm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del frontend:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

### 4. Verificar instalación

```bash
npm run dev
```

Deberías ver:

```
VITE v7.2.4  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## Configuración

### Variables de Entorno

Edita el archivo `.env`:

```env
# URL del backend API
VITE_API_URL=http://127.0.0.1:8000/api
```

### Configuración de Tailwind

El archivo `tailwind.config.cjs` contiene:

- Modo oscuro habilitado con clase `dark`
- Paleta de colores personalizada
- Content paths optimizados

### Configuración de Vite

El archivo `vite.config.ts` incluye:

- Plugin de React con Fast Refresh
- Alias de importación `@/` → `./src/`
- Puerto fijo en 5173
- PostCSS con Tailwind y Autoprefixer

---

## Uso

### Iniciar servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:5173**

### Flujo de uso

1. **Login** - Ingresa con tus credenciales
2. **Dashboard** - Visualiza estadísticas generales
3. **Menú lateral** - Navega entre los módulos:
   - Países
   - Departamentos
   - Municipios
   - Empresas
   - Colaboradores
   - Asociaciones

### Compilar para producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

### Vista previa de producción

```bash
npm run preview
```

---

## Estructura del Proyecto

```
frontend/
├── public/                     # Archivos estáticos
├── src/
│   ├── app/
│   │   ├── App.tsx             # Componente raíz
│   │   ├── layouts/
│   │   │   └── MainLayout.tsx  # Layout principal con sidebar
│   │   ├── providers/
│   │   │   └── AuthProvider.tsx # Context de autenticación
│   │   └── routes/
│   │       ├── AppRoutes.tsx   # Definición de rutas
│   │       └── ProtectedRoute.tsx # HOC para rutas protegidas
│   │
│   ├── core/
│   │   ├── domain/
│   │   │   └── entities/       # Interfaces de dominio
│   │   └── infrastructure/
│   │       ├── api/            # Cliente Axios
│   │       └── repositories/   # Repositorios de datos
│   │
│   ├── features/
│   │   ├── auth/               # Autenticación
│   │   ├── dashboard/          # Panel principal
│   │   ├── paises/             # Gestión de países
│   │   ├── departamentos/      # Gestión de departamentos
│   │   ├── municipios/         # Gestión de municipios
│   │   ├── empresas/           # Gestión de empresas
│   │   ├── colaboradores/      # Gestión de colaboradores
│   │   └── asociaciones/       # Asociaciones
│   │
│   ├── shared/
│   │   ├── components/         # Componentes reutilizables
│   │   └── types/              # Tipos compartidos
│   │
│   ├── main.tsx                # Punto de entrada
│   └── index.css               # Estilos globales
│
├── .env                        # Variables de entorno
├── eslint.config.js            # Configuración ESLint
├── index.html                  # HTML principal
├── package.json
├── tailwind.config.cjs         # Configuración Tailwind
├── tsconfig.json               # Configuración TypeScript
├── vite.config.ts              # Configuración Vite
└── README.md                   # Este archivo
```

---

## Módulos Implementados

### Autenticación
- Login con JWT
- Protección de rutas
- Manejo de tokens
- Redirección automática

### Dashboard
- Estadísticas generales
- Tarjetas informativas
- Contadores en tiempo real

### Países
- CRUD completo
- Búsqueda en tiempo real

### Departamentos
- CRUD completo
- Relación con países
- Búsqueda y filtros

### Municipios
- CRUD completo
- Relación con departamentos
- Búsqueda anidada

### Empresas
- CRUD completo
- Información de contacto
- Validaciones de NIT/DPI

### Colaboradores
- CRUD completo
- Subida de fotografías
- Información completa (DPI, IGSS, NIT)
- Datos de contacto

### Asociaciones
- Vinculación empresa-colaborador
- Vista expandible
- Gestión de fechas de ingreso/salida
- Estado activo/inactivo

---

## Componentes Reutilizables

### Button
```tsx
<Button variant="primary" onClick={handleClick}>
  Guardar
</Button>
```

### Input
```tsx
<Input
  label="Nombre"
  value={nombre}
  onChange={(e) => setNombre(e.target.value)}
  required
/>
```

### Select
```tsx
<Select
  label="País"
  value={paisId}
  onChange={(e) => setPaisId(e.target.value)}
  options={paises}
/>
```

### Modal
```tsx
<Modal isOpen={isOpen} onClose={handleClose} title="Agregar País">
  {/* Contenido del modal */}
</Modal>
```

### Alert
```tsx
<Alert type="success" message="Guardado correctamente" />
```

### Table
```tsx
<Table
  columns={['ID', 'Nombre', 'Acciones']}
  data={data}
  renderRow={(item) => (
    <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.nombre}</td>
    </tr>
  )}
/>
```

### Card
```tsx
<Card title="Estadísticas">
  <p>Contenido de la tarjeta</p>
</Card>
```

---

## Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo (puerto 5173)

# Construcción
npm run build        # Compila TypeScript + construye para producción

# Vista previa
npm run preview      # Previsualiza la build de producción

# Linting
npm run lint         # Ejecuta ESLint en todos los archivos
```

---

## Tecnologías

### Core
- **React 19.2.0** - Biblioteca UI
- **TypeScript 5.9.3** - Tipado estático
- **Vite 7.2.4** - Build tool ultrarrápido

### Routing
- **React Router DOM 7.11.0** - Navegación SPA

### Styling
- **Tailwind CSS 3.4.19** - Framework CSS utility-first
- **PostCSS 8.5.6** - Procesador CSS
- **Autoprefixer 10.4.23** - Prefijos CSS automáticos

### Development
- **ESLint 9.39.1** - Linter de código
- **TypeScript ESLint 8.46.4** - Reglas TypeScript

---

## Solución de Problemas

### El servidor no inicia

```bash
# Limpia node_modules y reinstala
rm -rf node_modules package-lock.json
npm install
```

### Error de PostCSS/Tailwind

Verifica que `tailwind.config.cjs` use `module.exports`:

```javascript
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // ...
}
```

### Error de conexión con el backend

Verifica que el backend esté corriendo y la URL en `.env` sea correcta:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

---

## Convenciones de Código

- **Archivos**: PascalCase para componentes (`Button.tsx`)
- **Variables**: camelCase (`userName`)
- **Tipos**: PascalCase (`interface User`)
- **Constantes**: UPPER_SNAKE_CASE (`API_URL`)

---

## Autores

- **Desarrollo Frontend** - Fernando Camargo

---

**Gracias por usar el Sistema de Gestión de RRHH!**
