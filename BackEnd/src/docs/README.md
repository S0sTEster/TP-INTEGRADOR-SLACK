# TP Integrador Slack — Backend

API REST construida con **Node.js + Express 5 + MongoDB (Mongoose)** que replica las funcionalidades principales de Slack: registro y autenticación de usuarios, espacios de trabajo (workspaces) con roles e invitaciones por email, canales de comunicación y mensajería en tiempo real.

## Alcance del proyecto

El backend cubre los siguientes módulos funcionales:

- **Autenticación y cuentas de usuario**
  - Registro de usuarios con hash de contraseña (`bcrypt`).
  - Verificación de email mediante token enviado por correo (`nodemailer` + Gmail).
  - Login con emisión de token **JWT**.
  - Recuperación de contraseña (forgot-password / reset-password por email).
- **Workspaces (espacios de trabajo)**
  - Creación, listado, detalle, actualización y eliminación de workspaces.
  - Membresías con roles: `owner`, `admin` y `user`.
  - Invitaciones por email con token firmado; solo el `owner` puede invitar con rol `admin`.
  - Aceptación de invitaciones para unirse a un workspace.
- **Canales y mensajes**
  - Creación y listado de canales dentro de un workspace.
  - Envío y consulta del historial de mensajes de un canal.
  - **Streaming de mensajes en tiempo real** mediante **SSE (Server-Sent Events)**, con heartbeat cada 25 s.
- **Infraestructura**
  - Conexión a MongoDB por request (pensado para entornos serverless).
  - Manejo centralizado de errores y respuestas 404.
  - Preparado para deploy en **Vercel** (`vercel.json`, la app se exporta sin `listen` cuando corre en Vercel).

### Arquitectura

El código sigue una arquitectura por capas dentro de `src/`:

```
src/
├── main.js              # Punto de entrada: Express, middlewares globales y montaje de routers
├── config/              # Variables de entorno, conexión a MongoDB y configuración del mailer
├── routes/              # Definición de rutas y middlewares por endpoint
├── controllers/         # Reciben la request, delegan al service y arman la response
├── services/            # Lógica de negocio y validaciones
├── repositories/        # Acceso a datos (queries de Mongoose)
├── models/              # Esquemas de Mongoose (user, workspace, member, channel, messages)
├── middlewares/         # auth, workspace y manejo de errores
├── dto/                 # Transformación de datos de salida (mensajes, usuarios)
├── events/              # Bus de eventos interno (emisión de mensajes nuevos para SSE)
└── utils/               # Errores propios, bcrypt y templates de emails
```

Todas las respuestas siguen el formato:

```json
{ "ok": true, "status": 200, "message": "...", "data": { } }
```

## Middlewares

### Globales (aplican a **todos** los endpoints)

Definidos en `src/main.js`, en este orden:

| Middleware | Finalidad |
|---|---|
| `cors()` | Habilita peticiones cross-origin (necesario para el frontend). |
| `express.json()` | Parsea el body de las requests con formato JSON. |
| Middleware de conexión a MongoDB | Asegura la conexión a la base antes de cada request; si falla, responde `503`. |
| Handler 404 | Si ninguna ruta matchea, responde `404` con el método y la URL solicitada. |
| `errorHandlerMiddleware` | Captura errores de toda la app: errores con `status` propio, `ValidationError` y `CastError` de Mongoose → `400`, y cualquier otro error → `500`. |

### Por endpoint

| Middleware | Archivo | Finalidad |
|---|---|---|
| `authMiddleware` | `middlewares/auth.middleware.js` | Verifica el JWT. Lo toma del header `Authorization: Bearer <token>` o, como alternativa, del query param `auth_token` (usado por el stream SSE, que no puede enviar headers). Si es válido, deja `request.user = { id, name, email }`; si no, responde `401` (token inválido/expirado) o `400` (header mal formado o ausente). |
| `workspaceMiddleware(valid_roles)` | `middlewares/workspace.middleware.js` | Autorización sobre el workspace de la ruta (`:workspace_id`). Verifica que el workspace exista (`404` si no), que el usuario sea miembro (`403` si no) y, si se pasan roles, que su rol esté incluido en `valid_roles` (`403` si no). Deja `request.workspace` y `request.membership` disponibles para el controller. Con `[]` alcanza cualquier miembro; con `['owner']` solo el dueño; con `['owner', 'admin']` dueño o administrador. |

> En las tablas de abajo, **Globales** se refiere a `cors` + `express.json` + conexión MongoDB (+ 404 y error handler), que aplican a todas las rutas.

## Rutas y endpoints

### Auth — `/api/auth` (`routes/auth.router.js`)

Endpoints públicos (no requieren JWT).

| Método | Ruta | Middlewares | Descripción |
|---|---|---|---|
| POST | `/api/auth/register` | Globales | Registra un nuevo usuario (email, nombre y contraseña hasheada con bcrypt) y envía el email de verificación. Responde `201`. |
| POST | `/api/auth/login` | Globales | Autentica al usuario con email y contraseña; devuelve el `auth_token` (JWT) para usar en el resto de la API. |
| POST | `/api/auth/forgot-password` | Globales | Solicita el restablecimiento de contraseña: si el email está registrado, envía un correo con el enlace/token de reset. |
| POST | `/api/auth/reset-password` | Globales | Restablece la contraseña usando el `reset_token` recibido por email y la nueva `password`. |
| GET | `/api/auth/verify-email` | Globales | Verifica la cuenta usando el token enviado por query param `verification_token`. |
| GET | `/api/auth/verify-email/:verify_email_token` | Globales | Variante de la verificación de email con el token en la URL (enlace del correo). |
| GET | `/api/auth/verify-email/:email/resend` | Globales | Reenvía el email de verificación a la cuenta indicada (respuesta neutra para no revelar si la cuenta existe). |

### Users — `/api/users` (`routes/user.router.js`)

| Método | Ruta | Middlewares | Descripción |
|---|---|---|---|
| GET | `/api/users` | Globales | Devuelve el listado de usuarios registrados. |
| GET | `/api/users/:user_id` | Globales | Devuelve el detalle de un usuario por su ID. |

### Workspaces — `/api/workspace` y `/api/workspaces` (`routes/workspace.router.js`)

El mismo router está montado en ambos prefijos (singular y plural), por lo que todas estas rutas responden en las dos variantes.

| Método | Ruta | Middlewares | Descripción |
|---|---|---|---|
| POST | `/invitations/accept` | Globales + `authMiddleware` | Acepta una invitación mediante `invite_token` (body) y agrega al usuario autenticado como miembro del workspace con el rol de la invitación. Responde `201`. |
| POST | `/` | Globales + `authMiddleware` | Crea un workspace (`name`, `description`) y genera la membresía del creador con rol `owner`. Responde `201`. |
| GET | `/` | Globales + `authMiddleware` | Lista los workspaces de los que el usuario autenticado es miembro. |
| GET | `/:workspace_id` | Globales + `authMiddleware` + `workspaceMiddleware([])` | Devuelve el detalle de un workspace y el rol del usuario en él. Requiere ser miembro (cualquier rol). |
| GET | `/:workspace_id/members` | Globales + `authMiddleware` + `workspaceMiddleware([])` | Lista los miembros del workspace con sus roles. Requiere ser miembro (cualquier rol). |
| PUT | `/:workspace_id` | Globales + `authMiddleware` + `workspaceMiddleware(['owner', 'admin'])` | Actualiza nombre y/o descripción del workspace. Solo `owner` o `admin`. |
| DELETE | `/:workspace_id` | Globales + `authMiddleware` + `workspaceMiddleware(['owner'])` | Elimina el workspace. Exclusivo del `owner`. |
| POST | `/:workspace_id/invitations` | Globales + `authMiddleware` + `workspaceMiddleware(['owner', 'admin'])` | Envía una invitación por email (`guest_email`, `rol` opcional, por defecto `user`). Solo `owner` o `admin`; únicamente el `owner` puede invitar con rol `admin`. Responde `201`. |

### Channels — `/api/workspaces/:workspace_id/channels` (`routes/channels.router.js`)

Router montado con `mergeParams: true` para heredar `:workspace_id`. **Solo disponible bajo el prefijo plural `/api/workspaces`.**

| Método | Ruta | Middlewares | Descripción |
|---|---|---|---|
| GET | `/` | Globales + `authMiddleware` + `workspaceMiddleware([])` | Lista los canales del workspace. Requiere ser miembro (cualquier rol). |
| POST | `/` | Globales + `authMiddleware` + `workspaceMiddleware(['owner', 'admin'])` | Crea un canal (`name`, `description`) dentro del workspace. Solo `owner` o `admin`. Responde `201`. |
| GET | `/:channel_id/messages` | Globales + `authMiddleware` + `workspaceMiddleware([])` | Devuelve el historial de mensajes del canal. Requiere ser miembro (cualquier rol). |
| GET | `/:channel_id/messages/stream` | Globales + `authMiddleware` + `workspaceMiddleware([])` | Stream **SSE** (`text/event-stream`) que emite en tiempo real cada mensaje nuevo del canal. Incluye heartbeat (`: ping`) cada 25 s y se desuscribe al cerrarse la conexión. El JWT puede enviarse por query param `auth_token`. |
| POST | `/:channel_id/messages` | Globales + `authMiddleware` + `workspaceMiddleware([])` | Envía un mensaje (`contenido`) al canal como el usuario autenticado y lo publica en el bus de eventos para los clientes SSE. Responde `201`. |

## Puesta en marcha

### Requisitos

- Node.js (con soporte para ES Modules y `--watch`).
- Una base de datos MongoDB (local o Atlas).
- Una cuenta de Gmail con contraseña de aplicación para el envío de emails.

### Instalación

```bash
npm install
```

Crear un archivo `.env` en la raíz de `Backend/` tomando como referencia `.env.example`:

```env
MONGO_DB_URI='uri-de-conexion-a-mongodb'
MONGO_DB_NAME='nombre-de-la-db'
JWT_SECRET_KEY='clave-secreta-para-firmar-los-jwt'
GMAIL_USER='tumail@gmail.com'
GMAIL_PASSWORD='pppp pppp pppp pppp'
URL_BACKEND='http://localhost:8080'
URL_FRONTEND='http://localhost:5173'
PORT=8080
```

### Ejecución

```bash
npm run dev    # desarrollo, con recarga automática (node --watch)
npm start      # producción
```

### Pruebas

En la raíz del backend hay una colección y un environment de Postman listos para importar:

- `TP-Integrador-Slack.postman_collection.json`
- `TP-Integrador-Slack.postman_environment.json`

## Deploy

El proyecto incluye `vercel.json` para desplegarse como función serverless en Vercel. En ese entorno (`process.env.VERCEL`) la app no llama a `app.listen`; se exporta directamente para que Vercel la maneje, y la conexión a MongoDB se asegura por request mediante el middleware global.