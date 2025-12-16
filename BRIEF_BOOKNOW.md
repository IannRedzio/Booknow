# BookNow - Sistema de Gestión de Turnos y Reservas
## Brief Técnico Completo para Implementación

---

## 🎯 Contexto del Proyecto

### Quién Soy
Desarrollador full-stack con 3 años de experiencia en Coin, trabajando profesionalmente con:
- **Frontend:** React, JavaScript, TypeScript
- **Backend:** Node.js, Express, Sequelize
- **Database:** PostgreSQL
- **Entorno:** KDE Plasma Fedora 43

### Objetivo del Proyecto
Crear **BookNow**, un sistema de gestión de turnos/reservas como proyecto showcase para:
1. Conseguir clientes freelance locales (Argentina)
2. Generar ingresos adicionales mientras trabajo en Coin
3. Demostrar capacidades técnicas completas

### Mercado Objetivo
Negocios locales que necesitan gestionar turnos:
- Peluquerías y barberías
- Consultorios médicos, psicólogos, nutricionistas
- Profesores particulares y coaches
- Canchas deportivas (fútbol, paddle, tenis)
- Estudios de tatuajes y spa
- Veterinarias

### Timeline
**7-10 días** para MVP funcional y vendible

---

## 🚀 Stack Tecnológico OBLIGATORIO

```
Frontend:
├── React 18+
├── TypeScript
├── Tailwind CSS
├── React Router DOM
├── Axios
└── date-fns (manejo de fechas)

Backend:
├── Node.js 18+
├── Express
├── Sequelize ORM
├── PostgreSQL
├── JWT (autenticación)
├── Nodemailer (emails)
└── bcrypt (passwords)

Deploy:
├── Frontend: Vercel
├── Backend: Railway
└── Database: Railway PostgreSQL
```

---

## 📋 Alcance del MVP - Funcionalidades Detalladas

### 🌐 Vista Pública (Cliente)

#### 1. Landing Page del Negocio
**Elementos:**
- Nombre del negocio (prominente)
- Descripción breve
- Horarios de atención
- Datos de contacto
- Call-to-action: "Reservar Turno"
- Grid de servicios disponibles

**Diseño:**
- Hero section con gradiente
- Cards de servicios con hover effect
- Sección "Cómo funciona" (3 pasos)
- Footer con info del negocio

#### 2. Flujo de Reserva (4 pasos)

**Paso 1: Seleccionar Servicio**
- Grid de cards con todos los servicios activos
- Mostrar por cada servicio:
  - Nombre
  - Duración
  - Precio (si está configurado)
- Click en card → Selecciona y pasa al siguiente paso

**Paso 2: Seleccionar Fecha**
- Calendario interactivo
- Destacar días con disponibilidad
- Deshabilitar:
  - Fechas pasadas
  - Días sin horarios configurados
- Click en fecha → Carga horarios disponibles

**Paso 3: Seleccionar Horario**
- Grid de botones con horarios disponibles
- Formato: "09:00", "09:30", "10:00"...
- Estados:
  - Disponible (verde, clickeable)
  - Ocupado (gris, disabled)
  - Seleccionado (azul, highlight)

**Paso 4: Datos del Cliente**
- Formulario simple:
  - Nombre completo (requerido)
  - Email (requerido, validar formato)
  - Teléfono (requerido, formato argentino +549...)
  - Notas adicionales (opcional, textarea)
- Botón "Confirmar Reserva"

#### 3. Página de Confirmación
**Mostrar:**
- ✅ Ícono de éxito
- "¡Tu turno ha sido confirmado!"
- Resumen del turno:
  - Servicio
  - Fecha y hora
  - Duración
  - Datos del cliente
- Mensaje: "Te enviamos un email de confirmación"
- Botón: "Volver al inicio"

---

### 🔐 Panel Admin (Privado)

#### 1. Autenticación
**Login:**
- Email + Password
- Validación en backend
- JWT con expiración 24h
- Redirección a dashboard

**Register:**
- Email (único)
- Password (mínimo 6 caracteres)
- Nombre del negocio
- Auto-login después de registro

#### 2. Dashboard (Home del Admin)
**Métricas del día:**
- Total de turnos hoy
- Próximo turno (hora + cliente)
- Turnos completados hoy
- Turnos pendientes

**Turnos de Hoy:**
- Lista con scroll
- Por cada turno mostrar:
  - Hora
  - Cliente
  - Servicio
  - Duración
  - Estado (badge con color)
  - Botones: Ver detalles, Cambiar estado

**Gráfico (opcional para v1.1):**
- Turnos por día de la semana

#### 3. Calendario
**Vista:**
- Calendario mensual (estilo Google Calendar)
- Click en día → Modal con turnos de ese día
- Color-coding por servicio
- Navegación mes anterior/siguiente

**Modal de Día:**
- Lista de todos los turnos
- Horario de inicio
- Cliente + servicio
- Acciones: Ver, Editar, Eliminar

#### 4. Gestión de Servicios
**Lista de Servicios:**
- Tabla con columnas:
  - Nombre
  - Duración (minutos)
  - Precio
  - Estado (Activo/Inactivo - toggle)
  - Acciones (Editar, Eliminar)
- Botón: "+ Nuevo Servicio"

**Form Crear/Editar Servicio:**
- Nombre (input text, requerido)
- Duración (input number, minutos, requerido)
- Precio (input number, opcional)
- Activo (checkbox, default true)
- Botones: Guardar, Cancelar

**Validaciones:**
- Duración mínima: 15 minutos
- Duración máxima: 480 minutos (8 horas)
- No permitir eliminar servicio con turnos futuros

#### 5. Gestión de Turnos
**Lista de Turnos:**
- Tabla con filtros:
  - Por fecha (date picker)
  - Por estado (dropdown: Todos, Pendiente, Confirmado, Completado, Cancelado)
  - Por servicio (dropdown)
- Columnas:
  - Fecha
  - Hora
  - Cliente
  - Servicio
  - Estado
  - Acciones
- Paginación (20 por página)
- Botón: "+ Agregar Turno Manual"

**Modal Ver Turno:**
- Toda la info del turno
- Historial de cambios de estado (v1.1)
- Botones: Editar, Cambiar Estado, Eliminar

**Modal Crear Turno Manual:**
- Usar cuando cliente reserva por WhatsApp/teléfono
- Form:
  - Servicio (dropdown)
  - Fecha (date picker)
  - Hora (dropdown con slots disponibles)
  - Nombre cliente
  - Email cliente
  - Teléfono cliente
  - Notas
  - Origen (dropdown: Manual, WhatsApp - para futuro)
- Validar disponibilidad en tiempo real
- Botones: Crear, Cancelar

**Cambiar Estado:**
- Modal simple con radio buttons:
  - ⏳ Pendiente
  - ✅ Confirmado
  - 🎉 Completado
  - ❌ Cancelado
  - 🚫 No Show
- Botones: Guardar, Cancelar

#### 6. Configuración de Horarios
**Interface:**
- 7 cards (una por día de la semana)
- Por cada día:
  - Toggle: Activo/Inactivo
  - Si activo:
    - Hora inicio (time picker)
    - Hora fin (time picker)
    - Validar: fin > inicio

**Ejemplo visual:**
```
┌─────────────────────────────┐
│ Lunes              [ON/OFF] │
│ Desde: [09:00] Hasta: [18:00]│
└─────────────────────────────┘
┌─────────────────────────────┐
│ Martes             [ON/OFF] │
│ Desde: [09:00] Hasta: [18:00]│
└─────────────────────────────┘
...
```

**Validaciones:**
- No permitir rangos inválidos (ej: 18:00 - 09:00)
- Advertir si no hay días activos
- Botón global: "Guardar Horarios"

#### 7. Clientes (v1.1 - Opcional para después)
- Lista de todos los clientes únicos
- Historial de turnos por cliente
- Filtros y búsqueda

---

## 🗄️ Schema de Base de Datos - DETALLADO

### Tabla: users (Dueños de negocios)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL, -- bcrypt hash
  business_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_users_email ON users(email);
```

### Tabla: services
```sql
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  duration INTEGER NOT NULL, -- minutos
  price DECIMAL(10,2) DEFAULT NULL, -- opcional
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_services_user_id ON services(user_id);
CREATE INDEX idx_services_active ON services(active);
```

### Tabla: business_hours
```sql
CREATE TABLE business_hours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL, -- 0=Domingo, 1=Lunes, ..., 6=Sábado
  start_time TIME NOT NULL, -- formato: '09:00:00'
  end_time TIME NOT NULL,   -- formato: '18:00:00'
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  CONSTRAINT chk_day_of_week CHECK (day_of_week >= 0 AND day_of_week <= 6),
  CONSTRAINT chk_time_range CHECK (end_time > start_time),
  UNIQUE(user_id, day_of_week)
);

-- Índices
CREATE INDEX idx_business_hours_user_id ON business_hours(user_id);
CREATE INDEX idx_business_hours_day ON business_hours(day_of_week);
```

### Tabla: bookings
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
  client_name VARCHAR(255) NOT NULL,
  client_email VARCHAR(255) NOT NULL,
  client_phone VARCHAR(50) NOT NULL,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL, -- calculado: start_time + service.duration
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
    -- valores: pending, confirmed, completed, cancelled, no_show
  source VARCHAR(20) DEFAULT 'web',
    -- valores: web, manual, whatsapp (para futuro)
  notes TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  CONSTRAINT chk_status CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'no_show')),
  CONSTRAINT chk_source CHECK (source IN ('web', 'manual', 'whatsapp')),
  CONSTRAINT chk_booking_time CHECK (end_time > start_time)
);

-- Índices
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_date_status ON bookings(booking_date, status);
CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_email ON bookings(client_email);
```

### Relaciones
```
users (1) ──< (N) services
users (1) ──< (N) business_hours
users (1) ──< (N) bookings
services (1) ──< (N) bookings
```

---

## 🏗️ Estructura de Carpetas Completa

### Backend
```
backend/
├── src/
│   ├── config/
│   │   ├── database.js          # Configuración Sequelize
│   │   └── email.js             # Configuración Nodemailer
│   │
│   ├── models/
│   │   ├── index.js             # Sincronización y relaciones
│   │   ├── User.js              # Modelo User
│   │   ├── Service.js           # Modelo Service
│   │   ├── BusinessHour.js      # Modelo BusinessHour
│   │   └── Booking.js           # Modelo Booking
│   │
│   ├── controllers/
│   │   ├── auth.controller.js        # Register, Login, Me
│   │   ├── services.controller.js    # CRUD servicios
│   │   ├── bookings.controller.js    # CRUD turnos
│   │   ├── availability.controller.js # Calcular disponibilidad
│   │   └── businessHours.controller.js # Config horarios
│   │
│   ├── routes/
│   │   ├── index.js                  # Router principal
│   │   ├── auth.routes.js            # Rutas auth
│   │   ├── services.routes.js        # Rutas servicios
│   │   ├── bookings.routes.js        # Rutas turnos
│   │   ├── availability.routes.js    # Rutas disponibilidad
│   │   └── businessHours.routes.js   # Rutas horarios
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js        # Verificar JWT
│   │   ├── validation.middleware.js  # express-validator
│   │   └── errorHandler.middleware.js # Manejo errores global
│   │
│   ├── utils/
│   │   ├── email.util.js             # Funciones envío emails
│   │   ├── availability.util.js      # Lógica de slots
│   │   ├── validation.util.js        # Validaciones custom
│   │   └── dateTime.util.js          # Helpers de fechas
│   │
│   └── app.js                   # Entry point
│
├── .env                         # Variables de entorno
├── .env.example                 # Ejemplo de .env
├── .gitignore
├── package.json
└── README.md
```

### Frontend
```
frontend/
├── src/
│   ├── pages/
│   │   ├── public/
│   │   │   ├── Landing.tsx           # Home pública
│   │   │   ├── BookingFlow.tsx       # Flujo de reserva
│   │   │   └── BookingConfirmation.tsx # Confirmación
│   │   │
│   │   └── admin/
│   │       ├── Login.tsx             # Login admin
│   │       ├── Register.tsx          # Registro admin
│   │       ├── Dashboard.tsx         # Dashboard principal
│   │       ├── Calendar.tsx          # Calendario mensual
│   │       ├── Services.tsx          # Gestión servicios
│   │       ├── Bookings.tsx          # Gestión turnos
│   │       └── Settings.tsx          # Config horarios
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Loading.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   └── Card.tsx
│   │   │
│   │   ├── booking/
│   │   │   ├── ServiceSelector.tsx   # Paso 1: Elegir servicio
│   │   │   ├── DatePicker.tsx        # Paso 2: Elegir fecha
│   │   │   ├── TimeSlots.tsx         # Paso 3: Elegir hora
│   │   │   └── BookingForm.tsx       # Paso 4: Datos cliente
│   │   │
│   │   ├── admin/
│   │   │   ├── Sidebar.tsx           # Menú lateral
│   │   │   ├── Header.tsx            # Header con logout
│   │   │   ├── StatCard.tsx          # Cards de métricas
│   │   │   ├── CalendarView.tsx      # Componente calendario
│   │   │   ├── BookingCard.tsx       # Card de turno
│   │   │   ├── ServiceForm.tsx       # Form crear/editar servicio
│   │   │   ├── BookingModal.tsx      # Modal detalles turno
│   │   │   └── TimeConfigCard.tsx    # Card config día
│   │   │
│   │   └── layout/
│   │       ├── PublicLayout.tsx      # Layout para vistas públicas
│   │       └── AdminLayout.tsx       # Layout para admin
│   │
│   ├── hooks/
│   │   ├── useAuth.ts                # Hook autenticación
│   │   ├── useServices.ts            # Hook servicios
│   │   ├── useBookings.ts            # Hook turnos
│   │   ├── useAvailability.ts        # Hook disponibilidad
│   │   └── useBusinessHours.ts       # Hook horarios
│   │
│   ├── context/
│   │   └── AuthContext.tsx           # Context de auth
│   │
│   ├── api/
│   │   ├── axios.ts                  # Cliente Axios config
│   │   ├── auth.api.ts               # Llamadas auth
│   │   ├── services.api.ts           # Llamadas servicios
│   │   ├── bookings.api.ts           # Llamadas turnos
│   │   ├── availability.api.ts       # Llamadas disponibilidad
│   │   └── businessHours.api.ts      # Llamadas horarios
│   │
│   ├── types/
│   │   └── index.ts                  # Tipos TypeScript
│   │
│   ├── utils/
│   │   ├── dateUtils.ts              # Helpers fechas
│   │   ├── validation.ts             # Validaciones
│   │   └── format.ts                 # Formateo datos
│   │
│   ├── App.tsx                  # Componente raíz
│   ├── main.tsx                 # Entry point
│   └── index.css                # Estilos globales + Tailwind
│
├── public/
│   └── favicon.ico
│
├── .env                         # Variables de entorno
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

---

## 🔌 API Endpoints Completos

### Base URL
```
Development: http://localhost:3000/api
Production: https://booknow-api.railway.app/api
```

### 🔐 Autenticación

#### POST /api/auth/register
**Descripción:** Registrar nuevo negocio

**Request Body:**
```json
{
  "email": "negocio@email.com",
  "password": "123456",
  "business_name": "Peluquería El Estilo"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "user": {
      "id": "abc-123-def-456",
      "email": "negocio@email.com",
      "business_name": "Peluquería El Estilo"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errores:**
- 400: Email ya registrado
- 400: Datos inválidos

#### POST /api/auth/login
**Descripción:** Login

**Request Body:**
```json
{
  "email": "negocio@email.com",
  "password": "123456"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "abc-123-def-456",
      "email": "negocio@email.com",
      "business_name": "Peluquería El Estilo"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Errores:**
- 401: Credenciales inválidas
- 404: Usuario no encontrado

#### GET /api/auth/me
**Descripción:** Obtener usuario actual (requiere token)

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "abc-123-def-456",
    "email": "negocio@email.com",
    "business_name": "Peluquería El Estilo"
  }
}
```

---

### 🛍️ Servicios

#### GET /api/services
**Descripción:** Listar servicios activos (público)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "service-1",
      "name": "Corte de pelo",
      "duration": 30,
      "price": "5000.00",
      "active": true
    },
    {
      "id": "service-2",
      "name": "Barba",
      "duration": 20,
      "price": "3000.00",
      "active": true
    }
  ]
}
```

#### GET /api/services/:id
**Descripción:** Detalle de servicio (público)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "service-1",
    "name": "Corte de pelo",
    "duration": 30,
    "price": "5000.00",
    "active": true
  }
}
```

#### POST /api/admin/services
**Descripción:** Crear servicio (requiere auth)

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "name": "Coloración",
  "duration": 60,
  "price": 8000
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Servicio creado exitosamente",
  "data": {
    "id": "service-3",
    "name": "Coloración",
    "duration": 60,
    "price": "8000.00",
    "active": true
  }
}
```

**Validaciones:**
- name: requerido, string, max 255 chars
- duration: requerido, integer, min 15, max 480
- price: opcional, decimal

#### PUT /api/admin/services/:id
**Descripción:** Actualizar servicio (requiere auth)

**Request Body:**
```json
{
  "name": "Coloración Premium",
  "duration": 90,
  "price": 10000,
  "active": true
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Servicio actualizado exitosamente",
  "data": {
    "id": "service-3",
    "name": "Coloración Premium",
    "duration": 90,
    "price": "10000.00",
    "active": true
  }
}
```

#### DELETE /api/admin/services/:id
**Descripción:** Eliminar servicio (requiere auth)

**Response (200):**
```json
{
  "success": true,
  "message": "Servicio eliminado exitosamente"
}
```

**Errores:**
- 400: No se puede eliminar servicio con turnos futuros

---

### 📅 Disponibilidad

#### GET /api/availability
**Descripción:** Obtener horarios disponibles (público)

**Query Params:**
- date: YYYY-MM-DD (requerido)
- service_id: UUID (requerido)
- user_id: UUID (requerido - del negocio)

**Ejemplo:**
```
GET /api/availability?date=2024-01-15&service_id=service-1&user_id=user-abc
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "date": "2024-01-15",
    "service": {
      "id": "service-1",
      "name": "Corte de pelo",
      "duration": 30
    },
    "availableSlots": [
      "09:00",
      "09:30",
      "10:00",
      "10:30",
      "11:00",
      "14:00",
      "14:30",
      "15:00",
      "15:30",
      "16:00",
      "16:30",
      "17:00",
      "17:30"
    ]
  }
}
```

**Response sin disponibilidad (200):**
```json
{
  "success": true,
  "data": {
    "date": "2024-01-15",
    "service": {...},
    "availableSlots": []
  }
}
```

**Errores:**
- 400: Fecha en formato inválido
- 400: Fecha pasada
- 404: Servicio no encontrado

---

### 📝 Turnos (Público)

#### POST /api/bookings
**Descripción:** Crear nueva reserva (público)

**Request Body:**
```json
{
  "user_id": "user-abc",
  "service_id": "service-1",
  "client_name": "Juan Pérez",
  "client_email": "juan@email.com",
  "client_phone": "+5491123456789",
  "booking_date": "2024-01-15",
  "start_time": "10:00",
  "notes": "Prefiero corte moderno"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Turno reservado exitosamente",
  "data": {
    "id": "booking-xyz",
    "service": {
      "id": "service-1",
      "name": "Corte de pelo",
      "duration": 30
    },
    "client_name": "Juan Pérez",
    "client_email": "juan@email.com",
    "client_phone": "+5491123456789",
    "booking_date": "2024-01-15",
    "start_time": "10:00",
    "end_time": "10:30",
    "status": "pending",
    "notes": "Prefiero corte moderno"
  }
}
```

**Errores:**
- 400: Horario no disponible
- 400: Datos inválidos
- 400: Fecha pasada

---

### 📝 Turnos (Admin)

#### GET /api/admin/bookings
**Descripción:** Listar turnos con filtros (requiere auth)

**Headers:**
```
Authorization: Bearer {token}
```

**Query Params (opcionales):**
- date: YYYY-MM-DD (filtrar por fecha)
- status: pending|confirmed|completed|cancelled|no_show
- service_id: UUID
- page: number (default: 1)
- limit: number (default: 20)

**Ejemplo:**
```
GET /api/admin/bookings?date=2024-01-15&status=confirmed
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "bookings": [
      {
        "id": "booking-1",
        "service": {
          "id": "service-1",
          "name": "Corte de pelo"
        },
        "client_name": "Juan Pérez",
        "client_email": "juan@email.com",
        "client_phone": "+5491123456789",
        "booking_date": "2024-01-15",
        "start_time": "10:00",
        "end_time": "10:30",
        "status": "confirmed",
        "source": "web",
        "notes": null,
        "created_at": "2024-01-10T15:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 45,
      "totalPages": 3
    }
  }
}
```

#### GET /api/admin/bookings/:id
**Descripción:** Detalle de turno (requiere auth)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "booking-1",
    "service": {
      "id": "service-1",
      "name": "Corte de pelo",
      "duration": 30,
      "price": "5000.00"
    },
    "client_name": "Juan Pérez",
    "client_email": "juan@email.com",
    "client_phone": "+5491123456789",
    "booking_date": "2024-01-15",
    "start_time": "10:00",
    "end_time": "10:30",
    "status": "confirmed",
    "source": "web",
    "notes": "Prefiero corte moderno",
    "created_at": "2024-01-10T15:30:00Z",
    "updated_at": "2024-01-10T15:30:00Z"
  }
}
```

#### POST /api/admin/bookings
**Descripción:** Crear turno manualmente (requiere auth)

**Request Body:**
```json
{
  "service_id": "service-1",
  "client_name": "María García",
  "client_email": "maria@email.com",
  "client_phone": "+5491187654321",
  "booking_date": "2024-01-16",
  "start_time": "11:00",
  "source": "manual",
  "notes": "Reservado por teléfono"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Turno creado exitosamente",
  "data": {
    "id": "booking-xyz",
    "service": {...},
    "client_name": "María García",
    "booking_date": "2024-01-16",
    "start_time": "11:00",
    "end_time": "11:30",
    "status": "pending",
    "source": "manual"
  }
}
```

#### PUT /api/admin/bookings/:id
**Descripción:** Actualizar turno (requiere auth)

**Request Body:**
```json
{
  "booking_date": "2024-01-17",
  "start_time": "14:00",
  "notes": "Cliente pidió cambio de horario"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Turno actualizado exitosamente",
  "data": {
    "id": "booking-xyz",
    "booking_date": "2024-01-17",
    "start_time": "14:00",
    "end_time": "14:30",
    ...
  }
}
```

#### PATCH /api/admin/bookings/:id/status
**Descripción:** Cambiar estado del turno (requiere auth)

**Request Body:**
```json
{
  "status": "completed"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Estado actualizado exitosamente",
  "data": {
    "id": "booking-xyz",
    "status": "completed",
    ...
  }
}
```

**Valores válidos de status:**
- pending
- confirmed
- completed
- cancelled
- no_show

#### DELETE /api/admin/bookings/:id
**Descripción:** Eliminar turno (requiere auth)

**Response (200):**
```json
{
  "success": true,
  "message": "Turno eliminado exitosamente"
}
```

---

### ⚙️ Configuración de Horarios

#### GET /api/admin/business-hours
**Descripción:** Obtener horarios configurados (requiere auth)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "bh-1",
      "day_of_week": 1,
      "day_name": "Lunes",
      "start_time": "09:00:00",
      "end_time": "18:00:00",
      "is_active": true
    },
    {
      "id": "bh-2",
      "day_of_week": 2,
      "day_name": "Martes",
      "start_time": "09:00:00",
      "end_time": "18:00:00",
      "is_active": true
    },
    {
      "id": "bh-3",
      "day_of_week": 0,
      "day_name": "Domingo",
      "start_time": null,
      "end_time": null,
      "is_active": false
    }
  ]
}
```

#### PUT /api/admin/business-hours
**Descripción:** Actualizar horarios (requiere auth)

**Request Body:**
```json
{
  "hours": [
    {
      "day_of_week": 1,
      "start_time": "09:00",
      "end_time": "18:00",
      "is_active": true
    },
    {
      "day_of_week": 2,
      "start_time": "09:00",
      "end_time": "18:00",
      "is_active": true
    },
    {
      "day_of_week": 0,
      "is_active": false
    }
  ]
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Horarios actualizados exitosamente",
  "data": [...]
}
```

**Validaciones:**
- day_of_week: 0-6
- start_time < end_time
- Formato horario: HH:MM

---

## 🧠 Lógica de Disponibilidad - ALGORITMO DETALLADO

### Función: calculateAvailableSlots()

**Input:**
- date: String (YYYY-MM-DD)
- serviceId: UUID
- userId: UUID (del negocio)

**Output:**
- Array de strings con horarios disponibles (["09:00", "09:30", ...])

### Implementación paso a paso:

```javascript
// utils/availability.util.js

const { Op } = require('sequelize');
const { Service, BusinessHour, Booking } = require('../models');
const { parseISO, format, addMinutes, parse, isBefore, startOfDay } = require('date-fns');

/**
 * Calcula los slots disponibles para una fecha y servicio
 */
async function calculateAvailableSlots(date, serviceId, userId) {
  // ===== PASO 1: Validaciones =====
  
  // 1.1 Validar formato de fecha
  const bookingDate = parseISO(date);
  if (isNaN(bookingDate.getTime())) {
    throw new Error('Formato de fecha inválido');
  }
  
  // 1.2 Validar que no sea fecha pasada
  const today = startOfDay(new Date());
  if (isBefore(bookingDate, today)) {
    throw new Error('No se pueden reservar turnos en fechas pasadas');
  }
  
  // ===== PASO 2: Obtener servicio =====
  const service = await Service.findOne({
    where: {
      id: serviceId,
      user_id: userId,
      active: true
    }
  });
  
  if (!service) {
    throw new Error('Servicio no encontrado o inactivo');
  }
  
  // ===== PASO 3: Obtener configuración de horarios =====
  const dayOfWeek = bookingDate.getDay(); // 0=Domingo, 1=Lunes, ..., 6=Sábado
  
  const businessHour = await BusinessHour.findOne({
    where: {
      user_id: userId,
      day_of_week: dayOfWeek,
      is_active: true
    }
  });
  
  // Si no hay horarios configurados para ese día, retornar array vacío
  if (!businessHour) {
    return [];
  }
  
  // ===== PASO 4: Generar todos los slots posibles =====
  const allSlots = generateTimeSlots(
    businessHour.start_time,
    businessHour.end_time,
    service.duration,
    30 // intervalo entre slots en minutos (hardcoded por ahora)
  );
  
  // ===== PASO 5: Obtener turnos ya reservados =====
  const existingBookings = await Booking.findAll({
    where: {
      user_id: userId,
      booking_date: date,
      status: {
        [Op.in]: ['pending', 'confirmed'] // Solo turnos activos
      }
    },
    include: [{
      model: Service,
      attributes: ['duration']
    }]
  });
  
  // ===== PASO 6: Filtrar slots disponibles =====
  const availableSlots = allSlots.filter(slot => {
    return isSlotAvailable(slot, service.duration, existingBookings);
  });
  
  return availableSlots;
}

/**
 * Genera array de horarios posibles
 * 
 * Ejemplo:
 * - start: "09:00:00"
 * - end: "18:00:00"
 * - serviceDuration: 30
 * - interval: 30
 * 
 * Return: ["09:00", "09:30", "10:00", ..., "17:30"]
 */
function generateTimeSlots(startTime, endTime, serviceDuration, interval) {
  const slots = [];
  
  // Parsear horarios
  const start = parse(startTime, 'HH:mm:ss', new Date());
  const end = parse(endTime, 'HH:mm:ss', new Date());
  
  let currentSlot = start;
  
  // Generar slots mientras haya tiempo suficiente para completar el servicio
  while (true) {
    const slotEnd = addMinutes(currentSlot, serviceDuration);
    
    // Si el servicio terminaría después del horario de cierre, parar
    if (slotEnd > end) {
      break;
    }
    
    // Agregar slot en formato "HH:mm"
    slots.push(format(currentSlot, 'HH:mm'));
    
    // Avanzar al siguiente slot
    currentSlot = addMinutes(currentSlot, interval);
  }
  
  return slots;
}

/**
 * Verifica si un slot está disponible
 * 
 * Un slot está disponible si NO se superpone con ningún turno existente
 */
function isSlotAvailable(slot, serviceDuration, existingBookings) {
  // Parsear el slot
  const slotStart = parse(slot, 'HH:mm', new Date());
  const slotEnd = addMinutes(slotStart, serviceDuration);
  
  // Verificar superposición con cada turno existente
  for (const booking of existingBookings) {
    const bookingStart = parse(booking.start_time, 'HH:mm:ss', new Date());
    const bookingEnd = parse(booking.end_time, 'HH:mm:ss', new Date());
    
    // Lógica de superposición:
    // Hay overlap si:
    // 1. El slot empieza durante un turno existente
    // 2. El slot termina durante un turno existente
    // 3. El slot engloba completamente a un turno existente
    
    const hasOverlap = (
      // Caso 1: slot empieza dentro del turno
      (slotStart >= bookingStart && slotStart < bookingEnd) ||
      // Caso 2: slot termina dentro del turno
      (slotEnd > bookingStart && slotEnd <= bookingEnd) ||
      // Caso 3: slot engloba al turno
      (slotStart <= bookingStart && slotEnd >= bookingEnd)
    );
    
    if (hasOverlap) {
      return false; // Slot NO disponible
    }
  }
  
  return true; // Slot disponible
}

module.exports = {
  calculateAvailableSlots
};
```

### Ejemplos de funcionamiento:

#### Ejemplo 1: Día normal con algunos turnos

**Input:**
- Fecha: Lunes 2024-01-15
- Servicio: Corte (30 min)
- Horario: 09:00 - 18:00
- Turnos existentes:
  - 10:00 - 10:30
  - 14:00 - 15:00 (Coloración 60 min)

**Proceso:**
1. Slots posibles: [09:00, 09:30, 10:00, 10:30, ..., 17:30]
2. Filtrar 10:00 (ocupado)
3. Filtrar 14:00, 14:30 (dentro de coloración)

**Output:**
```javascript
[
  "09:00", "09:30", 
  "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
]
```

#### Ejemplo 2: Servicio largo al final del día

**Input:**
- Horario: 09:00 - 18:00
- Servicio: Coloración (90 min)

**Proceso:**
- Último slot debe terminar antes de 18:00
- 16:30 + 90min = 18:00 ✅
- 17:00 + 90min = 18:30 ❌ (pasa del cierre)

**Output:**
```javascript
["09:00", "09:30", ..., "16:00", "16:30"]
// NO incluye 17:00 ni 17:30
```

#### Ejemplo 3: Día sin configuración

**Input:**
- Fecha: Domingo
- Sin horarios configurados (is_active: false)

**Output:**
```javascript
[]
```

#### Ejemplo 4: Todos los slots ocupados

**Input:**
- Horario: 09:00 - 12:00
- Turnos: 09:00-10:00, 10:00-11:00, 11:00-12:00

**Output:**
```javascript
[]
```

---

## 📧 Sistema de Emails

### Configuración (config/email.js)

```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false, // true para 465, false para otros puertos
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD // App password si usas Gmail
  }
});

// Verificar conexión
transporter.verify(function(error, success) {
  if (error) {
    console.log('❌ Error en configuración de email:', error);
  } else {
    console.log('✅ Servidor de email listo');
  }
});

module.exports = transporter;
```

### Utilidades (utils/email.util.js)

```javascript
const transporter = require('../config/email');
const { format, parseISO } = require('date-fns');
const { es } = require('date-fns/locale');

/**
 * Envía email de confirmación al cliente
 */
async function sendBookingConfirmation(booking, service, businessName) {
  const dateFormatted = format(
    parseISO(booking.booking_date),
    "EEEE d 'de' MMMM",
    { locale: es }
  );
  
  const mailOptions = {
    from: `"${businessName}" <${process.env.EMAIL_USER}>`,
    to: booking.client_email,
    subject: '✅ Confirmación de turno - ' + businessName,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #667eea; }
          .info-row { display: flex; justify-content: space-between; margin: 10px 0; }
          .label { font-weight: bold; color: #667eea; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">¡Tu turno ha sido confirmado!</h1>
          </div>
          
          <div class="content">
            <p>Hola <strong>${booking.client_name}</strong>,</p>
            <p>Tu turno ha sido reservado exitosamente. Te esperamos!</p>
            
            <div class="info-box">
              <h3 style="margin-top: 0; color: #667eea;">Detalles del turno</h3>
              
              <div class="info-row">
                <span class="label">Servicio:</span>
                <span>${service.name}</span>
              </div>
              
              <div class="info-row">
                <span class="label">Fecha:</span>
                <span>${dateFormatted}</span>
              </div>
              
              <div class="info-row">
                <span class="label">Horario:</span>
                <span>${booking.start_time.substring(0, 5)}</span>
              </div>
              
              <div class="info-row">
                <span class="label">Duración:</span>
                <span>${service.duration} minutos</span>
              </div>
              
              ${service.price ? `
                <div class="info-row">
                  <span class="label">Precio:</span>
                  <span>$${service.price}</span>
                </div>
              ` : ''}
            </div>
            
            <p>Si necesitás cancelar o modificar tu turno, por favor comunicate con nosotros.</p>
            
            <div class="footer">
              <p><strong>${businessName}</strong></p>
              <p style="font-size: 12px; color: #999;">Este es un email automático, por favor no respondas a este mensaje.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
    console.log('✅ Email enviado a:', booking.client_email);
    return true;
  } catch (error) {
    console.error('❌ Error enviando email:', error);
    // No tirar error para que el turno se cree igual
    return false;
  }
}

/**
 * Envía notificación al admin sobre nuevo turno
 */
async function sendNewBookingNotification(booking, service, adminEmail, businessName) {
  const dateFormatted = format(
    parseISO(booking.booking_date),
    "EEEE d 'de' MMMM",
    { locale: es }
  );
  
  const mailOptions = {
    from: `"BookNow" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: '🔔 Nuevo turno reservado',
    html: `
      <h2>Nuevo turno en ${businessName}</h2>
      <p><strong>Cliente:</strong> ${booking.client_name}</p>
      <p><strong>Email:</strong> ${booking.client_email}</p>
      <p><strong>Teléfono:</strong> ${booking.client_phone}</p>
      <p><strong>Servicio:</strong> ${service.name}</p>
      <p><strong>Fecha:</strong> ${dateFormatted}</p>
      <p><strong>Horario:</strong> ${booking.start_time.substring(0, 5)}</p>
      ${booking.notes ? `<p><strong>Notas:</strong> ${booking.notes}</p>` : ''}
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('❌ Error enviando notificación admin:', error);
    return false;
  }
}

module.exports = {
  sendBookingConfirmation,
  sendNewBookingNotification
};
```

---

## 🔐 Modelos de Sequelize con Relaciones

### models/index.js

```javascript
const sequelize = require('../config/database');
const User = require('./User');
const Service = require('./Service');
const BusinessHour = require('./BusinessHour');
const Booking = require('./Booking');

// ===== RELACIONES =====

// User -> Services (1:N)
User.hasMany(Service, {
  foreignKey: 'user_id',
  as: 'services',
  onDelete: 'CASCADE'
});
Service.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// User -> BusinessHours (1:N)
User.hasMany(BusinessHour, {
  foreignKey: 'user_id',
  as: 'businessHours',
  onDelete: 'CASCADE'
});
BusinessHour.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// User -> Bookings (1:N)
User.hasMany(Booking, {
  foreignKey: 'user_id',
  as: 'bookings',
  onDelete: 'CASCADE'
});
Booking.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// Service -> Bookings (1:N)
Service.hasMany(Booking, {
  foreignKey: 'service_id',
  as: 'bookings',
  onDelete: 'RESTRICT' // No permitir eliminar servicio con turnos
});
Booking.belongsTo(Service, {
  foreignKey: 'service_id',
  as: 'service'
});

// ===== SINCRONIZACIÓN =====

const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a DB establecida');
    
    // En desarrollo: alter actualiza las tablas sin borrar datos
    // En producción: NO usar force ni alter, usar migraciones
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✅ Modelos sincronizados');
  } catch (error) {
    console.error('❌ Error sincronizando DB:', error);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  User,
  Service,
  BusinessHour,
  Booking,
  syncDatabase
};
```

### models/User.js

```javascript
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const bcrypt = require('bcrypt');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: {
        msg: 'Debe ser un email válido'
      }
    }
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [6, 255],
        msg: 'La contraseña debe tener al menos 6 caracteres'
      }
    }
  },
  business_name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [3, 255],
        msg: 'El nombre del negocio debe tener entre 3 y 255 caracteres'
      }
    }
  }
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true,
  hooks: {
    // Hook para hashear password antes de crear
    beforeCreate: async (user) => {
      if (user.password) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    },
    // Hook para hashear password antes de actualizar
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    }
  }
});

// Método de instancia para validar password
User.prototype.validatePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

// Método para obtener usuario sin password
User.prototype.toJSON = function() {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;
```

### models/Service.js

```javascript
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Service = sequelize.define('Service', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [3, 255],
        msg: 'El nombre debe tener entre 3 y 255 caracteres'
      }
    }
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: {
        args: [15],
        msg: 'La duración mínima es 15 minutos'
      },
      max: {
        args: [480],
        msg: 'La duración máxima es 480 minutos (8 horas)'
      }
    },
    comment: 'Duración en minutos'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: {
        args: [0],
        msg: 'El precio no puede ser negativo'
      }
    }
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'services',
  timestamps: true,
  underscored: true
});

module.exports = Service;
```

### models/BusinessHour.js

```javascript
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BusinessHour = sequelize.define('BusinessHour', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  day_of_week: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0,
      max: 6
    },
    comment: '0=Domingo, 1=Lunes, ..., 6=Sábado'
  },
  start_time: {
    type: DataTypes.TIME,
    allowNull: true,
    comment: 'Formato: HH:MM:SS'
  },
  end_time: {
    type: DataTypes.TIME,
    allowNull: true,
    comment: 'Formato: HH:MM:SS'
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'business_hours',
  timestamps: true,
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'day_of_week']
    }
  ],
  validate: {
    // Validación custom: end_time debe ser mayor que start_time
    timeRangeValid() {
      if (this.is_active && this.start_time && this.end_time) {
        if (this.start_time >= this.end_time) {
          throw new Error('El horario de fin debe ser mayor al de inicio');
        }
      }
    }
  }
});

module.exports = BusinessHour;
```

### models/Booking.js

```javascript
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  service_id: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'services',
      key: 'id'
    }
  },
  client_name: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      len: {
        args: [3, 255],
        msg: 'El nombre debe tener entre 3 y 255 caracteres'
      }
    }
  },
  client_email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: {
        msg: 'Debe ser un email válido'
      }
    }
  },
  client_phone: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      is: {
        args: /^\+?[1-9]\d{1,14}$/,
        msg: 'Formato de teléfono inválido'
      }
    }
  },
  booking_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    comment: 'Formato: YYYY-MM-DD'
  },
  start_time: {
    type: DataTypes.TIME,
    allowNull: false,
    comment: 'Formato: HH:MM:SS'
  },
  end_time: {
    type: DataTypes.TIME,
    allowNull: false,
    comment: 'Calculado automáticamente: start_time + service.duration'
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no_show'),
    defaultValue: 'pending',
    allowNull: false
  },
  source: {
    type: DataTypes.ENUM('web', 'manual', 'whatsapp'),
    defaultValue: 'web',
    allowNull: false
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'bookings',
  timestamps: true,
  underscored: true,
  validate: {
    // Validación: end_time debe ser mayor que start_time
    timeRangeValid() {
      if (this.start_time >= this.end_time) {
        throw new Error('La hora de fin debe ser mayor a la de inicio');
      }
    }
  }
});

module.exports = Booking;
```

---

## 🛠️ Middleware

### middleware/auth.middleware.js

```javascript
const jwt = require('jsonwebtoken');
const { User } = require('../models');

/**
 * Middleware para verificar JWT y agregar user al request
 */
async function authMiddleware(req, res, next) {
  try {
    // Obtener token del header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Token no proporcionado'
      });
    }
    
    const token = authHeader.substring(7); // Remover "Bearer "
    
    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Buscar usuario
    const user = await User.findByPk(decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no encontrado'
      });
    }
    
    // Agregar user al request
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Token inválido'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expirado'
      });
    }
    
    console.error('Error en auth middleware:', error);
    return res.status(500).json({
      success: false,
      error: 'Error de autenticación'
    });
  }
}

module.exports = authMiddleware;
```

### middleware/errorHandler.middleware.js

```javascript
/**
 * Middleware global para manejo de errores
 */
function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err);
  
  // Error de validación de Sequelize
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Error de validación',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }
  
  // Error de constraint único
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      error: 'El registro ya existe',
      details: err.errors.map(e => ({
        field: e.path,
        message: e.message
      }))
    });
  }
  
  // Error de foreign key
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      success: false,
      error: 'Referencia inválida'
    });
  }
  
  // Error default
  return res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Error interno del servidor'
  });
}

module.exports = errorHandler;
```

---

## 📦 Dependencias Completas

### Backend (package.json)

```json
{
  "name": "booknow-backend",
  "version": "1.0.0",
  "description": "Sistema de gestión de turnos - Backend",
  "main": "src/app.js",
  "scripts": {
    "start": "node src/app.js",
    "dev": "nodemon src/app.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "sequelize": "^6.35.2",
    "pg": "^8.11.3",
    "pg-hstore": "^2.3.4",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.0.2",
    "nodemailer": "^6.9.7",
    "express-validator": "^7.0.1",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "date-fns": "^3.0.6"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
```

### Frontend (package.json)

```json
{
  "name": "booknow-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.21.1",
    "axios": "^1.6.5",
    "date-fns": "^3.0.6",
    "react-day-picker": "^8.10.0",
    "react-hot-toast": "^2.4.1",
    "lucide-react": "^0.303.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.47",
    "@types/react-dom": "^18.2.18",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.0.11",
    "tailwindcss": "^3.4.1",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.33"
  }
}
```

---

## 🌍 Variables de Entorno

### Backend (.env)

```bash
# Entorno
NODE_ENV=development

# Servidor
PORT=3000

# Base de datos
DB_HOST=localhost
DB_PORT=5432
DB_NAME=booknow_db
DB_USER=postgres
DB_PASSWORD=tu_password_aqui

# JWT
JWT_SECRET=tu_super_secret_key_muy_segura_aqui_cambiar_en_produccion
JWT_EXPIRES_IN=24h

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_app_password_aqui

# Frontend URL (para CORS y emails)
FRONTEND_URL=http://localhost:5173
```

### Backend (.env.example)

```bash
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=booknow_db
DB_USER=postgres
DB_PASSWORD=

JWT_SECRET=
JWT_EXPIRES_IN=24h

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASSWORD=

FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```bash
VITE_API_URL=http://localhost:3000/api
```

### Frontend (.env.example)

```bash
VITE_API_URL=http://localhost:3000/api
```

---

## 📅 Plan de Implementación por Fases

### 🎯 FASE 1: Setup Inicial (Día 1)
**Objetivo:** Estructura base funcionando

**Backend:**
- [ ] Crear estructura de carpetas
- [ ] Setup Express básico con CORS
- [ ] Configurar Sequelize + conexión DB
- [ ] Crear modelos: User, Service, BusinessHour, Booking
- [ ] Sincronizar DB (crear tablas)
- [ ] Middleware de error handler

**Frontend:**
- [ ] Crear proyecto con Vite
- [ ] Setup Tailwind CSS
- [ ] Estructura de carpetas
- [ ] Configurar React Router
- [ ] Setup Axios client

**Deploy:**
- [ ] Deploy backend vacío en Railway
- [ ] Deploy frontend vacío en Vercel
- [ ] Crear DB en Railway

**Criterio de éxito:** 
- Backend responde en /api/health con { status: "ok" }
- Frontend muestra "BookNow - Coming Soon"

---

### 🔐 FASE 2: Autenticación (Día 2)
**Objetivo:** Sistema de login/register funcionando

**Backend:**
- [ ] Controller auth.controller.js
  - [ ] POST /register (crear user, retornar token)
  - [ ] POST /login (validar, retornar token)
  - [ ] GET /me (requiere auth)
- [ ] Middleware auth.middleware.js
- [ ] Utils para JWT

**Frontend:**
- [ ] Context de autenticación
- [ ] Página Register
- [ ] Página Login
- [ ] Hook useAuth
- [ ] Protected routes
- [ ] Axios interceptor para token

**Testing:**
- [ ] Registrar usuario desde frontend
- [ ] Login y guardar token
- [ ] Verificar protección de rutas

**Criterio de éxito:**
- Usuario puede registrarse
- Usuario puede hacer login
- Token se guarda y persiste
- Rutas admin protegidas funcionan

---

### 🛍️ FASE 3: Servicios CRUD (Día 3)
**Objetivo:** Admin puede gestionar servicios

**Backend:**
- [ ] Controller services.controller.js
  - [ ] GET /services (público)
  - [ ] GET /services/:id (público)
  - [ ] POST /admin/services (auth)
  - [ ] PUT /admin/services/:id (auth)
  - [ ] DELETE /admin/services/:id (auth)
- [ ] Validaciones con express-validator

**Frontend:**
- [ ] API client services.api.ts
- [ ] Hook useServices
- [ ] Página admin/Services.tsx
  - [ ] Tabla de servicios
  - [ ] Modal crear/editar
  - [ ] Botón eliminar con confirmación
- [ ] Componente ServiceForm

**Testing:**
- [ ] Crear varios servicios
- [ ] Editar servicio
- [ ] Desactivar/activar servicio
- [ ] Eliminar servicio

**Criterio de éxito:**
- CRUD completo funciona
- Validaciones en frontend y backend
- Errores se muestran correctamente

---

### ⚙️ FASE 4: Configuración Horarios (Día 3)
**Objetivo:** Admin puede configurar horarios de atención

**Backend:**
- [ ] Controller businessHours.controller.js
  - [ ] GET /admin/business-hours (auth)
  - [ ] PUT /admin/business-hours (auth, actualiza los 7 días)
- [ ] Crear horarios default al registrar usuario

**Frontend:**
- [ ] API client businessHours.api.ts
- [ ] Hook useBusinessHours
- [ ] Página admin/Settings.tsx
  - [ ] 7 cards (una por día)
  - [ ] Toggle activo/inactivo
  - [ ] Time pickers
  - [ ] Validaciones
  - [ ] Botón guardar

**Testing:**
- [ ] Configurar horarios para varios días
- [ ] Desactivar días
- [ ] Validar rangos horarios

**Criterio de éxito:**
- Cada día configurable independientemente
- Validaciones funcionan
- Cambios se guardan correctamente

---

### 📅 FASE 5: Disponibilidad (Día 4)
**Objetivo:** Lógica de cálculo de slots disponibles

**Backend:**
- [ ] Utils availability.util.js
  - [ ] calculateAvailableSlots()
  - [ ] generateTimeSlots()
  - [ ] isSlotAvailable()
- [ ] Controller availability.controller.js
  - [ ] GET /availability
- [ ] Testing exhaustivo de casos edge

**Frontend:**
- [ ] API client availability.api.ts
- [ ] Hook useAvailability
- [ ] Testing manual con Postman/Thunder Client

**Testing Crítico:**
- [ ] Día sin horarios configurados → []
- [ ] Día con todos los slots ocupados → []
- [ ] Servicio largo al final del día → últimos slots excluidos
- [ ] Overlapping de turnos → slots correctamente filtrados
- [ ] Fecha pasada → error

**Criterio de éxito:**
- Algoritmo retorna slots correctos en todos los casos
- Performance aceptable (<500ms)

---

### 📝 FASE 6: Bookings - Backend (Día 4-5)
**Objetivo:** CRUD completo de turnos en backend

**Backend:**
- [ ] Controller bookings.controller.js
  - [ ] POST /bookings (público, crear turno)
    - [ ] Validar disponibilidad
    - [ ] Calcular end_time
    - [ ] Crear booking
    - [ ] Enviar emails
  - [ ] GET /admin/bookings (auth, con filtros y paginación)
  - [ ] GET /admin/bookings/:id (auth)
  - [ ] POST /admin/bookings (auth, crear manual)
  - [ ] PUT /admin/bookings/:id (auth)
  - [ ] PATCH /admin/bookings/:id/status (auth)
  - [ ] DELETE /admin/bookings/:id (auth)
- [ ] Utils email.util.js
  - [ ] sendBookingConfirmation()
  - [ ] sendNewBookingNotification()
- [ ] Validaciones exhaustivas

**Testing:**
- [ ] Crear turno desde público
- [ ] Email llega correctamente
- [ ] No se puede crear turno en horario ocupado
- [ ] Filtros y paginación funcionan
- [ ] Cambios de estado persisten

**Criterio de éxito:**
- Todos los endpoints funcionan
- Validaciones previenen conflictos
- Emails se envían correctamente

---

### 🎨 FASE 7: Frontend Público - Flujo Reserva (Día 5-6)
**Objetivo:** Cliente puede reservar turno completo

**Frontend:**
- [ ] Página Landing.tsx
  - [ ] Hero section
  - [ ] Grid de servicios
  - [ ] Call to action
- [ ] Página BookingFlow.tsx
  - [ ] Step 1: ServiceSelector
    - [ ] Grid de cards
    - [ ] Selección y navegación
  - [ ] Step 2: DatePicker
    - [ ] Calendario react-day-picker
    - [ ] Destacar disponibilidad
    - [ ] Deshabilitar pasados
  - [ ] Step 3: TimeSlots
    - [ ] Grid de horarios
    - [ ] Loading al cambiar fecha
    - [ ] Estados disponible/ocupado
  - [ ] Step 4: BookingForm
    - [ ] Inputs validados
    - [ ] Submit y loading
- [ ] Página BookingConfirmation.tsx
  - [ ] Resumen del turno
  - [ ] Mensaje de email enviado

**Testing:**
- [ ] Flujo completo end-to-end
- [ ] Responsive en mobile
- [ ] Errores se muestran bien
- [ ] Loading states

**Criterio de éxito:**
- Cliente puede completar reserva sin ayuda
- UX fluida y clara
- Mobile friendly

---

### 🔐 FASE 8: Panel Admin - Dashboard (Día 6-7)
**Objetivo:** Admin ve sus turnos y métricas

**Frontend:**
- [ ] Layout AdminLayout.tsx
  - [ ] Sidebar con navegación
  - [ ] Header con logout
- [ ] Página Dashboard.tsx
  - [ ] Stat cards (turnos hoy, próximo turno, etc)
  - [ ] Lista de turnos del día
  - [ ] Acciones rápidas
- [ ] Componente BookingCard
  - [ ] Info del turno
  - [ ] Badge de estado
  - [ ] Botones de acción

**Testing:**
- [ ] Métricas se calculan correctamente
- [ ] Lista se actualiza en tiempo real
- [ ] Navegación funciona

**Criterio de éxito:**
- Dashboard informativo y útil
- Acceso rápido a funciones principales

---

### 📆 FASE 9: Panel Admin - Gestión Turnos (Día 7-8)
**Objetivo:** Admin puede gestionar todos los turnos

**Frontend:**
- [ ] Página Bookings.tsx
  - [ ] Tabla con todos los turnos
  - [ ] Filtros (fecha, estado, servicio)
  - [ ] Paginación
  - [ ] Botón "Agregar Manual"
- [ ] Modal BookingModal
  - [ ] Ver detalles
  - [ ] Editar turno
  - [ ] Cambiar estado
  - [ ] Eliminar con confirmación
- [ ] Form crear turno manual
  - [ ] Selects de servicio, fecha
  - [ ] Slots disponibles automáticos
  - [ ] Validaciones

**Testing:**
- [ ] Crear turno manual
- [ ] Editar turno existente
- [ ] Cambiar estados
- [ ] Eliminar turno
- [ ] Filtros funcionan

**Criterio de éxito:**
- Admin puede gestionar turnos completamente
- Validaciones previenen errores

---

### 📅 FASE 10: Panel Admin - Calendario (Día 8)
**Objetivo:** Vista de calendario mensual

**Frontend:**
- [ ] Página Calendar.tsx
  - [ ] Calendario mensual
  - [ ] Color-coding por servicio
  - [ ] Click en día → modal con turnos
  - [ ] Navegación mes anterior/siguiente
- [ ] Modal con lista de turnos del día

**Testing:**
- [ ] Calendario muestra turnos correctamente
- [ ] Navegación entre meses
- [ ] Click en día funciona

**Criterio de éxito:**
- Vista clara de todos los turnos
- Fácil navegación

---

### 🎨 FASE 11: Polish y Responsive (Día 9)
**Objetivo:** Pulir detalles y asegurar responsive

**Frontend y Backend:**
- [ ] Revisar todos los loading states
- [ ] Mejorar mensajes de error
- [ ] Agregar toast notifications
- [ ] Testing exhaustivo en mobile
- [ ] Ajustar estilos y espaciados
- [ ] Optimizar performance
- [ ] Agregar favicon
- [ ] Screenshots para README

**Testing:**
- [ ] Testing en diferentes dispositivos
- [ ] Testing en diferentes navegadores
- [ ] Flujos completos sin errores

**Criterio de éxito:**
- App se ve profesional
- Funciona perfecto en mobile
- Sin bugs conocidos

---

### 📦 FASE 12: Deploy Final y Documentación (Día 10)
**Objetivo:** Producción lista y documentada

**Deploy:**
- [ ] Deploy final en Railway (backend)
- [ ] Deploy final en Vercel (frontend)
- [ ] Variables de entorno en producción
- [ ] Testing en producción
- [ ] Dominio custom (opcional)

**Documentación:**
- [ ] README.md completo con:
  - [ ] Descripción del proyecto
  - [ ] Screenshots
  - [ ] Tecnologías usadas
  - [ ] Instalación local
  - [ ] Variables de entorno
  - [ ] API endpoints
- [ ] Video demo de 2-3 minutos
- [ ] Guía de uso rápido

**Testing Final:**
- [ ] Flujo completo en producción
- [ ] Emails funcionan
- [ ] Performance aceptable

**Criterio de éxito:**
- App en producción funcionando 100%
- Documentación clara y completa
- Demo video listo para mostrar

---

## 🎯 Criterios de Éxito del MVP Completo

El MVP está completo cuando se cumplen TODOS estos criterios:

### Funcionalidad:
- [ ] Usuario puede registrarse como negocio
- [ ] Admin puede configurar servicios (crear, editar, eliminar)
- [ ] Admin puede configurar horarios de atención
- [ ] Cliente puede ver servicios disponibles
- [ ] Cliente puede reservar un turno exitosamente
- [ ] Sistema calcula disponibilidad correctamente (sin overlapping)
- [ ] Cliente recibe email de confirmación
- [ ] Admin recibe notificación de nuevo turno
- [ ] Admin ve turnos en dashboard
- [ ] Admin puede crear turnos manualmente
- [ ] Admin puede cambiar estados de turnos
- [ ] Admin puede ver calendario mensual

### Técnico:
- [ ] Sin errores en consola
- [ ] Manejo de errores en todas las rutas
- [ ] Validaciones en frontend y backend
- [ ] Loading states en todas las acciones async
- [ ] JWT funcionando correctamente
- [ ] Emails enviándose sin fallos

### UX/UI:
- [ ] Responsive en mobile, tablet y desktop
- [ ] Diseño profesional y limpio
- [ ] Navegación intuitiva
- [ ] Feedback visual en todas las acciones
- [ ] Mensajes de error claros

### Deploy:
- [ ] Backend en Railway funcionando
- [ ] Frontend en Vercel funcionando
- [ ] DB en Railway funcionando
- [ ] Variables de entorno configuradas
- [ ] HTTPS habilitado

### Documentación:
- [ ] README con instrucciones claras
- [ ] Screenshots de las pantallas principales
- [ ] Video demo de 2-3 minutos
- [ ] Código comentado en partes críticas

---

## 🚀 Próximos Pasos (Post-MVP)

### Versión 1.1 (Semana 2-3):
- [ ] Recordatorios automáticos por email (24h antes)
- [ ] Historial de clientes
- [ ] Estadísticas y gráficos
- [ ] Export de turnos a PDF/Excel
- [ ] Multi-idioma (español/inglés)

### Versión 1.5 (Semana 3-4):
- [ ] Integración WhatsApp con N8N
- [ ] Bot conversacional con Claude API
- [ ] Notificaciones por WhatsApp
- [ ] Pagos online (Mercado Pago)

### Versión 2.0 (Mes 2):
- [ ] Multi-negocio (white-label)
- [ ] Subdominio por cliente
- [ ] Roles y permisos (admin, empleado)
- [ ] App mobile (React Native)

---

## 💰 Estrategia de Monetización

### Pricing Sugerido:

**Plan Básico:** $30-50 USD/mes
- Sistema web completo
- Turnos ilimitados
- Emails automáticos
- Soporte por email

**Plan Pro:** $80-100 USD/mes
- Todo lo de Básico
- WhatsApp bot integrado
- Recordatorios automáticos
- Reportes avanzados
- Soporte prioritario

**Setup One-Time:** $200-300 USD
- Instalación y configuración
- Capacitación
- Personalización de diseño

### Pitch para Vender:

**"BookNow: Tu sistema de turnos que funciona 24/7"**

✅ Tus clientes reservan online, cualquier día, cualquier hora
✅ Eliminá la confusión de coordinar por WhatsApp
✅ Recordatorios automáticos = menos ausencias
✅ Ahorrá 2-3 horas diarias en gestión de turnos
✅ Se paga solo con 2-3 turnos que no perdés por mes

**Resultado:** Más turnos, más ingresos, menos estrés

---

## 🎬 INSTRUCCIONES FINALES PARA CLAUDE CODE

Claude Code, por favor ejecutá este plan siguiendo estas directrices:

### 1. **Prioridad Absoluta:**
   - Código funcional > Código perfecto
   - MVP completo > Features extras
   - Seguridad básica (JWT, bcrypt, validaciones)

### 2. **Orden de Implementación:**
   - Seguí las fases en orden (1 a 12)
   - No avances a la siguiente fase hasta completar la anterior
   - Testeá cada fase antes de continuar

### 3. **Estándares de Código:**
   - Comentarios en español en partes críticas
   - Nombres de variables/funciones en inglés
   - Consistent code style
   - Error handling en todas las rutas

### 4. **Testing:**
   - Testear manualmente cada endpoint con Postman/Thunder Client
   - Testear cada pantalla en Chrome + Firefox
   - Testear responsive en mobile real

### 5. **Documentación:**
   - Comentar la lógica de disponibilidad extensivamente
   - README con instrucciones de instalación
   - Documentar variables de entorno necesarias

### 6. **Optimizaciones:**
   - Índices en las columnas más consultadas
   - Lazy loading de componentes pesados (opcional)
   - Comprimir assets en producción

### 7. **Seguridad:**
   - CORS configurado correctamente
   - Rate limiting en endpoints críticos (opcional para MVP)
   - Sanitización de inputs
   - HTTPS en producción

### 8. **Deploy:**
   - Environment variables configuradas
   - Logs en producción
   - Monitoring básico

---

## ✅ Checklist Final Antes de Entregar MVP

- [ ] Todas las funcionalidades core funcionan
- [ ] No hay errores en consola (ni frontend ni backend)
- [ ] Responsive en mobile verificado
- [ ] Emails llegando correctamente
- [ ] Deploy en producción funcionando
- [ ] README completo con screenshots
- [ ] Video demo grabado
- [ ] Variables de entorno documentadas
- [ ] Código pusheado a GitHub
- [ ] Dominio custom configurado (opcional)

---

**Fecha de inicio:** [HOY]
**Fecha objetivo MVP:** [HOY + 10 días]
**Versión:** 1.0.0 MVP

---

## 🎯 ¡EMPECEMOS!

Claude Code, por favor comenzá por:

1. Confirmar que entendiste todo el brief
2. Generar la estructura de carpetas completa (backend + frontend)
3. Crear los archivos base con código inicial
4. Implementar Fase 1: Setup Inicial

Mantené foco en hacer que cada fase funcione completamente antes de avanzar.

¡Vamos a crear un producto increíble! 🚀
