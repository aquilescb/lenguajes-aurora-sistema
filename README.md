# Aurora — Sistema de gestión hotelera

Proyecto académico de la materia **Lenguajes IV**: un sistema web para un hotel ficticio, "Aurora". Tiene un **panel interno** para que el personal gestione reservas, habitaciones y consultas, y una **API REST** que también alimenta la [landing pública](https://github.com/aquilescb/lenguajes-aurora-landing).

> Aurora es un hotel ficticio: los nombres, imágenes, precios y cifras son de demostración.

## El problema

Un hotel que lleva reservas y consultas a mano (planillas, mensajes sueltos) se enfrenta a solapamientos de fechas, consultas sin responder y poca trazabilidad de quién hizo qué. Aurora centraliza todo en un solo sistema con roles diferenciados.

## Funcionalidades

**Panel del operador**
- Reservas: crear, aprobar, rechazar y cancelar, con detalle de cada una.
- Habitaciones: grilla con estado, bloqueo/desbloqueo y observaciones.
- Consultas de huéspedes: ver y marcar como resueltas; respuesta por email (EmailJS).

**Panel del administrador**
- Dashboard con indicadores (KPIs) y gráficos.
- Alta, edición y baja lógica de habitaciones.
- Alta, baja lógica y reactivación de operadores.

**API y seguridad**
- Autenticación con JWT (1 h) y autorización por rol (operador / administrador).
- Contraseñas con bcrypt; consultas SQL parametrizadas.
- Reservas que validan fechas y asignan una habitación libre del tipo pedido.
- Endpoints públicos para la landing: disponibilidad por tipo, crear reserva y crear consulta.

## Stack

| Capa | Tecnologías |
|---|---|
| Cliente | React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7, Zustand, Axios, Recharts, Framer Motion |
| Servidor | Node.js, Express 5, TypeScript, JWT, bcrypt |
| Base de datos | MySQL (`mysql2`) — esquema en [`server/sql/V1_creacion.sql`](server/sql/V1_creacion.sql) |
| Email | EmailJS |

## Arquitectura

```
Landing (React) ──┐
                  ├──►  API REST (Express)  ──►  MySQL
Panel (React) ────┘
        └── EmailJS (confirmaciones y respuestas por email)
```

```
client/   Panel interno (React + Vite)
server/   API REST (Express + TypeScript)
  sql/    Script de creación de la base y datos iniciales
```

## Cómo correrlo

Requisitos: **Node.js 20+** y **MySQL 8**.

1. **Base de datos**
   ```bash
   mysql -u <usuario> -p < server/sql/V1_creacion.sql
   ```
2. **Servidor** (http://localhost:4000)
   ```bash
   cd server
   cp .env.example .env     # completá DB_* y JWT_SECRET (obligatorio, mín. 16 caracteres)
   npm install
   npm run dev
   ```
3. **Panel** (http://localhost:5173)
   ```bash
   cd client
   cp .env.example .env     # VITE_API_URL y, opcional, las claves de EmailJS
   npm install
   npm run dev
   ```
4. **Landing**: ver el README de [lenguajes-aurora-landing](https://github.com/aquilescb/lenguajes-aurora-landing). Necesita el servidor corriendo.

El script SQL crea un administrador de **desarrollo**: `admin@aurora.com` / `admin`. Cambiá esa contraseña si exponés el sistema fuera de tu máquina.

## Mi participación

Proyecto en equipo, desarrollado junto a Gonzalo Villalba ([@gonzavillalba02](https://github.com/gonzavillalba02)).

- **Aquiles Cancinos**: parte visual y frontend — diseño e implementación del panel (login, vistas de operador y administrador, dashboard, modales de detalle) y, en la landing, animaciones y diseños clave.
- **Gonzalo Villalba ([@gonzavillalba02](https://github.com/gonzavillalba02))**: backend — servidor, base de datos, autenticación y CRUDs; además armó la base de la landing.

## Limitaciones conocidas

- El pago de la landing es **simulado**: no se procesan tarjetas; el servidor solo recibe el titular y los últimos 4 dígitos.
- No hay tests automatizados.
- El token JWT se guarda en `localStorage`; para un entorno real convendría una cookie `httpOnly`.
- No hay rate limiting ni cabeceras de seguridad adicionales (`helmet`).
- Sin despliegue en línea: se corre localmente.
