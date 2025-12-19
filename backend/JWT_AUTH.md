# Documentación de Autenticación JWT

## Endpoints de Autenticación

Base URL: `http://127.0.0.1:8000/api`

---

## Registro de Usuario

### `POST /auth/register`

Crea un nuevo usuario y devuelve un token JWT.

**Request:**
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "password_confirmation": "password123"
}
```

**Validaciones:**
- `name`: requerido, string, máximo 255 caracteres
- `email`: requerido, email válido, único, máximo 255 caracteres
- `password`: requerido, mínimo 6 caracteres, debe coincidir con confirmación

**Response (201):**
```json
{
  "message": "Usuario registrado exitosamente",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer",
  "expires_in": 3600,
  "user": {
    "id": 1,
    "name": "Test User",
    "email": "test@example.com",
    "created_at": "2025-12-19T19:30:00.000000Z",
    "updated_at": "2025-12-19T19:30:00.000000Z"
  }
}
```

---

## Login

### `POST /auth/login`

Autentica un usuario y devuelve un token JWT.

**Request:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Validaciones:**
- `email`: requerido, email válido
- `password`: requerido, mínimo 6 caracteres

**Response (200):**
```json
{
  "message": "Login exitoso",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer",
  "expires_in": 3600,
  "user": {
    "id": 1,
    "name": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

**Response Error (401):**
```json
{
  "error": "Credenciales inválidas"
}
```

---

## Obtener Usuario Autenticado

### `GET /auth/me`

Devuelve la información del usuario autenticado.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": 1,
  "name": "Test User",
  "email": "test@example.com",
  "email_verified_at": null,
  "created_at": "2025-12-19T19:30:00.000000Z",
  "updated_at": "2025-12-19T19:30:00.000000Z"
}
```

---

## Logout

### `POST /auth/logout`

Invalida el token actual del usuario.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Sesión cerrada exitosamente"
}
```

---

## Refresh Token

### `POST /auth/refresh`

Obtiene un nuevo token invalidando el actual.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Token actualizado",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer",
  "expires_in": 3600,
  "user": {
    "id": 1,
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

---

## 🔒 Protección de Rutas

Todas las rutas de la API (excepto login y register) están protegidas con JWT.

### Rutas Protegidas:
- `GET/POST/PUT/DELETE /api/paises`
- `GET/POST/PUT/DELETE /api/departamentos`
- `GET/POST/PUT/DELETE /api/municipios`
- `GET/POST/PUT/DELETE /api/empresas`
- `GET/POST/PUT/DELETE /api/colaboradores`
- `POST /api/colaboradores/{id}/empresas`
- `GET /api/colaboradores/{id}/empresas`

### ¿Cómo usar el token?

Incluye el token en el header `Authorization`:

```http
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
```

---

## Ejemplos de Uso

### cURL

#### Registro
```bash
curl -X POST http://127.0.0.1:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

#### Login
```bash
curl -X POST http://127.0.0.1:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@example.com",
    "password": "password123"
  }'
```

#### Acceder a ruta protegida
```bash
TOKEN="tu_token_aqui"

curl -X GET http://127.0.0.1:8000/api/paises \
  -H "Authorization: Bearer $TOKEN"
```

### JavaScript (Fetch)

```javascript
// Login
const loginResponse = await fetch('http://127.0.0.1:8000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'juan@example.com',
    password: 'password123'
  })
});

const { access_token } = await loginResponse.json();

// Usar token en peticiones
const paisesResponse = await fetch('http://127.0.0.1:8000/api/paises', {
  headers: {
    'Authorization': `Bearer ${access_token}`
  }
});

const paises = await paisesResponse.json();
```

### React Native (Axios)

```javascript
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

// Login
const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    email,
    password
  });
  
  const { access_token } = response.data;
  
  // Guardar token (AsyncStorage, SecureStore, etc.)
  await AsyncStorage.setItem('token', access_token);
  
  return response.data;
};

// Crear instancia de axios con token
const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Usar en la app
const getPaises = async () => {
  const response = await api.get('/paises');
  return response.data;
};
```

---

## Configuración JWT

### Archivo: `config/jwt.php`

```php
'ttl' => 60,  // Token expira en 60 minutos
'refresh_ttl' => 20160,  // Refresh token expira en 2 semanas
'algo' => 'HS256',  // Algoritmo de encriptación
'blacklist_enabled' => true,  // Habilitar blacklist para logout
```

### Variables de Entorno .env (En este caso opcional)

```env
JWT_SECRET=tu_clave_secreta_aqui
JWT_TTL=60
JWT_REFRESH_TTL=20160
```

---

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| `400` | Validación fallida (datos incorrectos) |
| `401` | No autenticado / Token inválido |
| `403` | No autorizado (sin permisos) |
| `404` | Recurso no encontrado |
| `500` | Error interno del servidor |

---

## Seguridad

### Consideraciones para produccion:

1. **HTTPS en Producción**: Siempre usar HTTPS para transmitir tokens
2. **Almacenamiento Seguro**: 
   - Web: LocalStorage o SessionStorage
   - Móvil: Secure Storage / Keychain
3. **Expiración de Tokens**: Los tokens expiran en 60 minutos
4. **Refresh Tokens**: Renovar antes de expirar
5. **Logout**: Siempre invalidar el token al cerrar sesión
6. **CORS**: Configurar correctamente en producción

---

## Flujo de Autenticación

```
┌─────────────┐
│   Cliente   │
└──────┬──────┘
       │
       │ 1. POST /auth/login
       ├────────────────────────────────┐
       │                                │
       │                         ┌──────▼──────┐
       │                         │   Laravel   │
       │                         │  + JWT Auth │
       │                         └──────┬──────┘
       │                                │
       │ 2. JWT Token                   │ Valida credenciales
       │◄───────────────────────────────┤
       │                                │
       │ 3. GET /api/paises             │
       │    Authorization: Bearer token │
       ├────────────────────────────────►
       │                                │
       │                                │ Valida token
       │                                │
       │ 4. Response data               │
       │◄───────────────────────────────┤
       │                                │
       │ 5. POST /auth/logout           │
       ├────────────────────────────────►
       │                                │
       │                                │ Invalida token
       │                                │
       │ 6. Success                     │
       │◄───────────────────────────────┘
       │
```

---

## Usuario de Prueba

registra un nuevo usuario con `/auth/register`.
