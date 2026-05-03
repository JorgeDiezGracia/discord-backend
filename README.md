# Discord Backend API

Backend de una plataforma de comunicación en tiempo real inspirada en Discord, desarrollado con Nest.js y PostgreSQL.

## Tecnologías utilizadas

- **Nest.js** — framework para el servidor
- **TypeORM** — ORM para la base de datos
- **PostgreSQL** — base de datos relacional
- **JWT** — autenticación con tokens
- **Docker** — contenerización de la aplicación
- **Swagger** — documentación interactiva de la API
- **Jest** — tests automatizados

## Requisitos previos

- Docker Desktop instalado y corriendo

## Cómo arrancar el proyecto

```bash
docker-compose up --build
```

La aplicación estará disponible en `http://localhost:3000`
La documentación de la API estará disponible en `http://localhost:3000/api/docs`

## Estructura del proyecto

src/
├── auth/          # Autenticación JWT, Guards y Roles
├── users/         # Gestión de usuarios
├── guilds/        # Gestión de servidores
├── channels/      # Gestión de canales
├── messages/      # Gestión de mensajes
└── main.ts        # Punto de entrada

## Endpoints principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /auth/register | Registrar usuario |
| POST | /auth/login | Iniciar sesión |
| GET | /guilds | Listar servidores |
| POST | /guilds | Crear servidor |
| GET | /channels/guild/:id | Canales de un servidor |
| POST | /messages | Enviar mensaje |
| GET | /messages/channel/:id | Mensajes de un canal |

## Seguridad

- Contraseñas hasheadas con bcrypt
- Rutas protegidas con JWT
- Sistema de roles (admin/user)
- Validación de datos de entrada

## Tests

```bash
npm test -- --verbose
```