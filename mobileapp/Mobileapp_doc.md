# RRHH Mobile App

Aplicación móvil para el registro de colaboradores usando React Native y Expo.

## Arquitectura

La aplicación sigue Clean Architecture con separación de responsabilidades:

```
src/
├── core/
│   ├── domain/
│   │   └── entities/          # Interfaces y tipos TypeScript
│   └── infrastructure/
│       ├── api/               # Cliente HTTP (Axios)
│       └── repositories/      # Acceso a datos (API)
├── features/
│   ├── auth/
│   │   └── screens/          # LoginScreen
│   └── colaboradores/
│       └── screens/          # HomeScreen, RegisterColaboradorScreen
└── shared/
    ├── components/           # Componentes reutilizables
    └── context/             # AuthContext (estado global)
```

## Características

- ✅ Autenticación JWT con el backend Laravel
- ✅ Registro de colaboradores
- ✅ Listado de colaboradores
- ✅ Selección de empresa
- ✅ Diseño dark mode consistente con el frontend web
- ✅ Validaciones de formularios
- ✅ Manejo de errores
- ✅ Pull to refresh

## Requisitos Previos

- Node.js 16+
- Expo CLI (`npm install -g expo-cli`)
- Backend Laravel corriendo en `http://localhost:8000`

## Instalación

```bash
cd mobileapp
npm install
```

## Configuración

### API URL

Edita `src/core/infrastructure/api/client.ts` según tu entorno:

```typescript
// Para emulador Android
const API_URL = 'http://10.0.2.2:8000/api';

// Para iOS simulator
const API_URL = 'http://localhost:8000/api';

// Para dispositivo físico (reemplaza con tu IP local)
const API_URL = 'http://192.168.1.X:8000/api';
```

## Ejecución

### Web (desarrollo rápido)
```bash
npm run web
```

### Android
```bash
npm run android
```

### iOS (solo en macOS)
```bash
npm run ios
```

### Expo Go (dispositivo físico)
```bash
npx expo start
```
Escanea el QR con la app Expo Go.

## Credenciales de Prueba

```
Email: admin@test.com
Password: password
```
Nota: Registra el usuario al iniciar el backend, los endpoints están documentados en backend.

## Flujo de la Aplicación

1. **Login**: Usuario ingresa credenciales
2. **Home**: Lista de colaboradores registrados
3. **Registrar**: Formulario para agregar nuevo colaborador

## Principios SOLID Aplicados

- **S**ingle Responsibility: Cada componente tiene una responsabilidad única
- **O**pen/Closed: Repositorios extensibles sin modificar código existente
- **L**iskov Substitution: Interfaces consistentes en repositories
- **I**nterface Segregation: Interfaces específicas por dominio
- **D**ependency Inversion: Componentes dependen de abstracciones (interfaces)

## Tecnologías

- React Native 0.76+
- Expo SDK 52+
- TypeScript 5.9+
- React Navigation 7+
- Axios
- AsyncStorage

## Estructura del Proyecto

- `core/domain`: Lógica de negocio pura (entidades)
- `core/infrastructure`: Implementación de acceso a datos
- `features`: Módulos de la aplicación (auth, colaboradores)
- `shared`: Recursos compartidos (context, componentes)
