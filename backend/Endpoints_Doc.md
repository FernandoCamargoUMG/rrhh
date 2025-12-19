# Pruebas de Endpoints API - Sistema RRHH

Servidor: `http://127.0.0.1:8000`

## 📋 PAÍSES

### Listar todos los países
```bash
GET http://127.0.0.1:8000/api/paises
```

### Obtener un país específico
```bash
GET http://127.0.0.1:8000/api/paises/1
```

### Crear un país
```bash
POST http://127.0.0.1:8000/api/paises
Content-Type: application/json

{
  "nombre": "México"
}
```

### Actualizar un país
```bash
PUT http://127.0.0.1:8000/api/paises/1
Content-Type: application/json

{
  "nombre": "Guatemala (actualizado)"
}
```

### Eliminar un país
```bash
DELETE http://127.0.0.1:8000/api/paises/6
```

---

## 🏛️ DEPARTAMENTOS

### Listar todos los departamentos
```bash
GET http://127.0.0.1:8000/api/departamentos
```

### Obtener un departamento específico
```bash
GET http://127.0.0.1:8000/api/departamentos/1
```

### Crear un departamento
```bash
POST http://127.0.0.1:8000/api/departamentos
Content-Type: application/json

{
  "nombre": "Izabal",
  "pais_id": 1
}
```

### Actualizar un departamento
```bash
PUT http://127.0.0.1:8000/api/departamentos/1
Content-Type: application/json

{
  "nombre": "Guatemala (Capital)",
  "pais_id": 1
}
```

### Eliminar un departamento
```bash
DELETE http://127.0.0.1:8000/api/departamentos/8
```

---

## 🏘️ MUNICIPIOS

### Listar todos los municipios
```bash
GET http://127.0.0.1:8000/api/municipios
```

### Obtener un municipio específico
```bash
GET http://127.0.0.1:8000/api/municipios/1
```

### Crear un municipio
```bash
POST http://127.0.0.1:8000/api/municipios
Content-Type: application/json

{
  "nombre": "Amatitlán",
  "departamento_id": 1
}
```

### Actualizar un municipio
```bash
PUT http://127.0.0.1:8000/api/municipios/1
Content-Type: application/json

{
  "nombre": "Ciudad de Guatemala",
  "departamento_id": 1
}
```

### Eliminar un municipio
```bash
DELETE http://127.0.0.1:8000/api/municipios/10
```

---

## 🏢 EMPRESAS

### Listar todas las empresas
```bash
GET http://127.0.0.1:8000/api/empresas
```

### Obtener una empresa específica
```bash
GET http://127.0.0.1:8000/api/empresas/1
```

### Crear una empresa
```bash
POST http://127.0.0.1:8000/api/empresas
Content-Type: application/json

{
  "nit": "99999999-9",
  "razon_social": "Empresa Nueva S.A.",
  "nombre_comercial": "EmpresaNueva",
  "telefono": "2999-9999",
  "email": "info@empresanueva.com",
  "municipio_id": 1
}
```

### Actualizar una empresa
```bash
PUT http://127.0.0.1:8000/api/empresas/1
Content-Type: application/json

{
  "nit": "12345678-9",
  "razon_social": "Tecnología Avanzada Actualizada S.A.",
  "nombre_comercial": "TechAdvance Pro",
  "telefono": "2334-5679",
  "email": "contacto@techadvance.com.gt",
  "municipio_id": 1
}
```

### Eliminar una empresa
```bash
DELETE http://127.0.0.1:8000/api/empresas/5
```

---

## 👥 COLABORADORES

### Listar todos los colaboradores
```bash
GET http://127.0.0.1:8000/api/colaboradores
```

### Obtener un colaborador específico (con sus empresas)
```bash
GET http://127.0.0.1:8000/api/colaboradores/1
```

### Crear un colaborador
```bash
POST http://127.0.0.1:8000/api/colaboradores
Content-Type: application/json

{
  "nombre_completo": "Pedro José Martínez López",
  "edad": 26,
  "telefono": "5559-0123",
  "email": "pmartinez@email.com"
}
```

### Actualizar un colaborador
```bash
PUT http://127.0.0.1:8000/api/colaboradores/1
Content-Type: application/json

{
  "nombre_completo": "Juan Carlos Pérez García (Actualizado)",
  "edad": 29,
  "telefono": "5551-2345",
  "email": "jperez@newemail.com"
}
```

### Eliminar un colaborador
```bash
DELETE http://127.0.0.1:8000/api/colaboradores/8
```

---

## 🔗 ASOCIACIONES COLABORADOR-EMPRESA

### Obtener empresas de un colaborador
```bash
GET http://127.0.0.1:8000/api/colaboradores/1/empresas
```

### Asociar empresas a un colaborador
```bash
POST http://127.0.0.1:8000/api/colaboradores/1/empresas
Content-Type: application/json

{
  "empresa_ids": [1, 2, 3]
}
```

### Cambiar las empresas de un colaborador (reemplazar)
```bash
POST http://127.0.0.1:8000/api/colaboradores/2/empresas
Content-Type: application/json

{
  "empresa_ids": [2, 4]
}
```

---

## 🧪 Pruebas con cURL (Terminal)

### Listar países
```bash
curl http://127.0.0.1:8000/api/paises
```

### Crear un colaborador
```bash
curl -X POST http://127.0.0.1:8000/api/colaboradores \
  -H "Content-Type: application/json" \
  -d "{\"nombre_completo\":\"Test User\",\"edad\":25,\"telefono\":\"5555-5555\",\"email\":\"test@test.com\"}"
```

### Asociar empresas a colaborador
```bash
curl -X POST http://127.0.0.1:8000/api/colaboradores/1/empresas \
  -H "Content-Type: application/json" \
  -d "{\"empresa_ids\":[1,2]}"
```

---

## 📊 Datos de Prueba Disponibles

### Países (6)
- Guatemala, El Salvador, Honduras, Nicaragua, Costa Rica, Panamá

### Departamentos de Guatemala (8)
- Guatemala, Sacatepéquez, Chimaltenango, Escuintla, Quetzaltenango, Alta Verapaz, Petén, Huehuetenango

### Municipios (10)
- Guatemala, Mixco, Villa Nueva, San Miguel Petapa, Villa Canales
- Antigua Guatemala, Ciudad Vieja, San Lucas Sacatepéquez
- Escuintla, Santa Lucía Cotzumalguapa

### Empresas (5)
- TechAdvance (NIT: 12345678-9)
- El Progreso (NIT: 98765432-1)
- ServiPro GT (NIT: 55555555-5)
- Colonial Industries (NIT: 77777777-7)
- DistriNacional (NIT: 33333333-3)

### Colaboradores (8)
Cada colaborador está asociado aleatoriamente con 1-3 empresas

---

## ✅ Validaciones Implementadas

### Países
- nombre: requerido, máximo 100 caracteres

### Departamentos
- nombre: requerido, máximo 100 caracteres
- pais_id: requerido, debe existir en tabla paises

### Municipios
- nombre: requerido, máximo 100 caracteres
- departamento_id: requerido, debe existir en tabla departamentos

### Empresas
- nit: requerido, máximo 50 caracteres, único
- razon_social: requerido, máximo 200 caracteres
- nombre_comercial: requerido, máximo 200 caracteres
- telefono: requerido, máximo 20 caracteres
- email: requerido, email válido, máximo 150 caracteres
- municipio_id: requerido, debe existir en tabla municipios

### Colaboradores
- nombre_completo: requerido, máximo 200 caracteres
- edad: requerido, entero, mínimo 18
- telefono: requerido, máximo 20 caracteres
- email: requerido, email válido, máximo 150 caracteres

### Asociación Colaborador-Empresa
- empresa_ids: requerido, array
- empresa_ids.*: debe existir en tabla empresas
