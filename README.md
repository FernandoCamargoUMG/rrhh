# Sistema de Gestión de Recursos Humanos (RRHH)

## Resumen del Sistema

Sistema de gestión de recursos humanos que permite administrar empresas, colaboradores y sus asociaciones. El sistema incluye:

- **Backend API REST**: Desarrollado con Laravel 12, proporciona endpoints para la gestión completa de países, departamentos, municipios, empresas y colaboradores.
- **Panel Web Administrativo**: Aplicación React con TypeScript que ofrece una interfaz completa para administradores con 8 módulos de gestión.
- **Aplicación Móvil**: App React Native con Expo para el registro y gestión de colaboradores desde dispositivos móviles.

### Características Principales

- Gestión jerárquica de geografía (País → Departamento → Municipio)
- Administración completa de empresas con información fiscal y ubicación
- Gestión de colaboradores con validaciones de datos
- Asociación múltiple de colaboradores con empresas
- Autenticación JWT para seguridad en todas las plataformas
- Diseño responsive en web y nativo en móvil
- Arquitectura limpia y modular en todos los componentes

## Arquitectura del Sistema

```
rrhh/
├── backend/          # API Laravel 12 + MySQL
├── frontend/         # Panel Web React + TypeScript + Vite
└── mobileapp/        # App móvil React Native + Expo
```

## Requisitos del Sistema

### Backend
- PHP 8.2 o superior
- Composer 2.x
- MySQL 8.0 o superior
- Extensiones PHP: PDO, mbstring, OpenSSL, JSON

### Frontend Web
- Node.js 18.x o superior
- npm 9.x o superior

### App Móvil
- Node.js 18.x o superior
- Expo CLI
- Android Studio (para emulador Android) o Xcode (para iOS)
- Dispositivo físico con Expo Go instalado (opcional)

## Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/FernandoCamargoUMG/rrhh.git
cd rrhh
```

### 2. Configurar Backend (API Laravel)

```bash
cd backend

# Instalar dependencias
composer install

# Copiar archivo de configuración
cp .env.example .env

# Configurar base de datos en .env
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=rrhh
# DB_USERNAME=root
# DB_PASSWORD=

# Generar clave de aplicación
php artisan key:generate

# Crear base de datos
mysql -u root -p -e "CREATE DATABASE rrhh"

# Ejecutar migraciones y seeders
php artisan migrate --seed

# Iniciar servidor de desarrollo
php artisan serve
```

El backend estará disponible en: `http://127.0.0.1:8000`

### 3. Configurar Frontend Web

```bash
cd ../frontend

# Instalar dependencias
npm install

# Configurar URL del API (opcional)
# Editar src/config/api.ts si el backend está en otra URL

# Iniciar servidor de desarrollo
npm run dev
```

El panel web estará disponible en: `http://localhost:5173`

### 4. Configurar App Móvil

```bash
cd ../mobileapp

# Instalar dependencias
npm install

# Configurar URL del API
# Editar src/core/infrastructure/api/client.ts
# Para Android: http://10.0.2.2:8000/api
# Para iOS: http://localhost:8000/api
# Para dispositivo físico: http://[IP_LOCAL]:8000/api

# Iniciar Expo
npx expo start
```

Para ejecutar la app:
- Presiona `a` para Android emulator
- Presiona `i` para iOS simulator
- Escanea el QR con Expo Go en dispositivo físico

## Manual de Usuario

### Panel Web Administrativo

#### Credenciales de Acceso por Defecto
```
Email: admin@example.com
Password: password
```

#### Módulos Disponibles

**1. Gestión de Países**
- Crear, editar, eliminar y listar países
- Validación de nombres únicos

**2. Gestión de Departamentos**
- Administrar departamentos asociados a países
- Selección de país mediante selector desplegable
- Visualización de relaciones jerárquicas

**3. Gestión de Municipios**
- Crear municipios vinculados a departamentos
- Selectores en cascada (País → Departamento → Municipio)
- Filtrado automático basado en selección superior

**4. Gestión de Empresas**
- Registro completo: NIT, razón social, nombre comercial
- Información de contacto: teléfono y email
- Asignación de ubicación geográfica (municipio)
- Validación de NIT único

**5. Gestión de Colaboradores**
- Registro de colaboradores: nombre, edad, teléfono, email
- Validación de edad mínima (18 años)
- Visualización en tabla responsive

**6. Asociación Colaborador-Empresa**
- Vincular colaboradores con una o múltiples empresas
- Gestión de relaciones muchos a muchos
- Actualización dinámica de asociaciones

**7. Dashboard**
- Estadísticas generales del sistema
- Resumen de entidades registradas
- Acceso rápido a módulos principales

#### Navegación

El panel incluye un menú lateral con acceso a todos los módulos. Cada módulo presenta:
- Lista de registros con paginación
- Botones de acción (Crear, Editar, Eliminar)
- Formularios con validación en tiempo real
- Mensajes de confirmación para operaciones destructivas

### Aplicación Móvil

#### Funcionalidades

**1. Inicio de Sesión**
- Autenticación con email y contraseña
- Uso de las mismas credenciales que el panel web
- Token JWT almacenado localmente

**2. Lista de Colaboradores**
- Visualización de todos los colaboradores registrados
- Información resumida: nombre, edad, teléfono, email
- Actualización mediante pull-to-refresh
- Botones de acción en cada tarjeta

**3. Registro de Colaboradores**
- Formulario simplificado de 4 campos
- Validaciones en tiempo real
- Asociación automática a empresa principal

**4. Edición de Colaboradores**
- Tap en icono de editar en cualquier tarjeta
- Formulario pre-llenado con datos actuales
- Actualización inmediata tras confirmar

**5. Eliminación de Colaboradores**
- Tap en icono de eliminar
- Confirmación antes de eliminar
- Actualización automática de la lista

#### Notas Importantes

- La asociación de colaboradores con empresas específicas debe realizarse desde el panel web
- La app móvil está optimizada para operaciones rápidas en campo
- Los cambios se sincronizan automáticamente con el backend

## Estructura de la Base de Datos

### Tablas Principales

**paises**
- id, nombre

**departamentos**
- id, nombre, pais_id

**municipios**
- id, nombre, departamento_id

**empresas**
- id, nit, razon_social, nombre_comercial, telefono, email, municipio_id

**colaboradores**
- id, nombre_completo, edad, telefono, email

**colaborador_empresa** (tabla pivote)
- colaborador_id, empresa_id

**users** (autenticación)
- id, name, email, password

## Endpoints del API

Consulta el archivo `backend/Endpoints_Doc.md` para documentación completa de todos los endpoints disponibles.

### Principales Endpoints

```
GET    /api/paises
GET    /api/departamentos
GET    /api/municipios
GET    /api/empresas
GET    /api/colaboradores
POST   /api/colaboradores
PUT    /api/colaboradores/{id}
DELETE /api/colaboradores/{id}
POST   /api/auth/login
POST   /api/auth/logout
```

## Solución de Problemas

### Backend no inicia
- Verificar que MySQL esté corriendo
- Confirmar credenciales en archivo .env
- Ejecutar `php artisan config:clear`

### Frontend no conecta con API
- Verificar que el backend esté corriendo en puerto 8000
- Revisar configuración de CORS en backend
- Confirmar URL del API en archivos de configuración

### App móvil no conecta
- Para emulador Android: usar `http://10.0.2.2:8000/api`
- Para dispositivo físico: usar IP local de la computadora
- Verificar que el dispositivo esté en la misma red
- Deshabilitar firewall temporalmente para pruebas

### Errores de permisos
- Ejecutar `chmod -R 777 storage bootstrap/cache` en backend (Linux/Mac)
- En Windows, verificar permisos de escritura en carpetas

## Tecnologías Utilizadas

### Backend
- Laravel 12
- MySQL 8
- JWT Authentication (tymon/jwt-auth)
- Laravel Sanctum

### Frontend Web
- React 18
- TypeScript
- Vite
- Axios
- React Router DOM
- TailwindCSS

### App Móvil
- React Native 0.76+
- Expo SDK 52
- TypeScript
- React Navigation 7
- AsyncStorage
- Axios

## Comandos Útiles

### Backend
```bash
php artisan migrate:fresh --seed  # Reiniciar base de datos
php artisan route:list            # Listar todas las rutas
php artisan tinker                # Consola interactiva
```

### Frontend
```bash
npm run build    # Construir para producción
npm run preview  # Previsualizar build de producción
```

### App Móvil
```bash
npx expo start --clear    # Iniciar limpiando cache
eas build --platform android  # Construir APK
```

## Contacto y Soporte

Desarrollado por: Fernando Camargo
Año: 2025
