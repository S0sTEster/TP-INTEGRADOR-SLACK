# TP Integrador Slack — FrontEnd

Aplicación **SPA (Single Page Application)** construida con **React 19 + Vite 8 + react-router 8** que replica la interfaz y el flujo de uso de Slack: registro e inicio de sesión, verificación de email, recuperación de contraseña, selección y administración de espacios de trabajo (workspaces), invitaciones por email, canales y chat con mensajería en tiempo real.

Consume la API del [Backend](../Backend/README.md) del proyecto. No usa librerías externas de UI ni de estado: los estilos son CSS propio y el estado se maneja con hooks de React y Context API.

## Alcance del proyecto

El frontend cubre los siguientes módulos funcionales:

- **Autenticación y cuenta**
  - Registro de usuario con validaciones en cliente (campos obligatorios, contraseña mínima de 8 caracteres).
  - Login con almacenamiento del **JWT en `localStorage`**.
  - Verificación de email desde el enlace del correo y reenvío del email de verificación.
  - Recuperación de contraseña (solicitud por email y restablecimiento con confirmación de contraseña).
- **Workspaces**
  - Home con el listado de workspaces del usuario y acceso a crear uno nuevo.
  - Creación de workspaces (nombre y descripción).
  - Edición y eliminación con control de permisos por rol (`owner`, `admin`, `user`).
  - Invitación de miembros por email con selección de rol (solo el `owner` puede invitar admins).
  - Aceptación de invitaciones mediante el enlace del correo (`/join-workspace?invite_token=...`), incluso si el usuario todavía no inició sesión.
- **Canales y chat en tiempo real**
  - Sidebar con canales y miembros del workspace (avatares con color por nombre y etiqueta de rol).
  - Creación de canales (solo `owner`/`admin`).
  - Chat por canal: carga del historial, envío de mensajes y **recepción en vivo vía SSE (`EventSource`)**, con deduplicación de mensajes y aviso si se pierde la conexión.
- **Infraestructura**
  - Rutas protegidas con un middleware de autenticación (`AuthMiddleware`).
  - Cliente HTTP centralizado con manejo de errores de red y de la API.
  - Persistencia de redirecciones pendientes (login e invitaciones) en `sessionStorage`.
  - Preparado para deploy en **Vercel** (`vercel.json` con rewrites para SPA).

### Arquitectura

```
src/
├── main.jsx             # Punto de entrada: BrowserRouter + App
├── App.jsx              # Definición de rutas (públicas y protegidas)
├── middleware/          # AuthMiddleware: protege rutas según la sesión
├── screens/             # Pantallas completas (una por ruta)
├── Components/          # Componentes reutilizables (sidebar, topbar, chat, modales, etc.)
├── hooks/               # Lógica de estado y efectos (formularios, requests, chat, sesión)
├── services/            # Comunicación con la API (auth, workspace, channel, httpClient, session)
├── contexts/            # WorkspaceContext: datos compartidos del workspace activo
├── utils/               # Validadores, decodificación de JWT, permisos por rol, colores, fechas
└── styles/              # Estilos globales
```

Flujo de datos: **Screen → hook → service → `httpClient` → API del Backend**. Las respuestas del backend (`{ ok, status, message, data }`) se consumen en los hooks, que exponen `loading`, `response` y `error` a las pantallas.

## Rutas de la aplicación

Definidas en `src/App.jsx`. Las rutas protegidas están anidadas bajo el layout `AuthMiddleware`; si no hay token, redirige a `/welcome`.

### Rutas protegidas (requieren sesión)

| Ruta | Pantalla | Middleware | Descripción |
|---|---|---|---|
| `/` y `/home` | `HomeScreen` | `AuthMiddleware` | Pantalla de inicio: saludo, listado de los workspaces del usuario (`WorkspaceList`), acceso a crear uno nuevo y panel lateral decorativo. |
| `/workspaces/new` | `CreateWorkspaceScreen` | `AuthMiddleware` | Formulario para crear un workspace (nombre y descripción). Al crearlo, el usuario queda como `owner`. |
| `/workspace/:workspace_id` | `WorkspaceScreen` | `AuthMiddleware` | Vista principal del workspace: topbar, rail de iconos, sidebar (canales, miembros y acciones de gestión) y el chat del canal seleccionado. Envuelve todo en `WorkspaceProvider`. |

### Rutas públicas

| Ruta | Pantalla | Middleware | Descripción |
|---|---|---|---|
| `/welcome` | `WelcomeScreen` | — | Landing de bienvenida; destino de redirección cuando no hay sesión. |
| `/login` | `LoginScreen` | — | Inicio de sesión con email y contraseña. Guarda el JWT y redirige a la ruta pendiente (`redirect_after_login`) o a `/`. |
| `/register` | `RegisterScreen` | — | Registro de usuario con validaciones en cliente; luego del registro se verifica el email por correo. |
| `/verify-email` | `VerifyEmailScreen` | — | Verifica la cuenta usando el `verification_token` que llega en la URL desde el email. |
| `/resend-email-verification` | `ResendEmailVerificationScreen` | — | Reenvía el email de verificación a una cuenta. |
| `/forgot-password` | `ForgotPasswordScreen` | — | Solicita el enlace de restablecimiento de contraseña por email. |
| `/reset-password` | `ResetPasswordScreen` | — | Restablece la contraseña con el `reset_token` del email; valida que ambas contraseñas coincidan (mínimo 8 caracteres). |
| `/join-workspace` | `JoinWorkspaceScreen` | —* | Acepta una invitación con el `invite_token` de la URL. Si el usuario no tiene sesión, guarda el token y la ruta pendiente y lo manda a `/login`; al volver, acepta la invitación y redirige al workspace. |

\* Es pública para poder recibir el enlace del correo sin sesión, pero la aceptación de la invitación en sí requiere estar autenticado (el hook gestiona el flujo de login pendiente).

## Middlewares y capas transversales

| Capa | Archivo | Finalidad |
|---|---|---|
| `AuthMiddleware` | `middleware/AuthMiddleware.jsx` | Ruta layout que protege `/`, `/home`, `/workspaces/new` y `/workspace/:workspace_id`. Usa `useAuth` (verifica si existe `auth_token` en `localStorage`): si hay sesión renderiza `<Outlet/>`; si no, redirige a `/welcome` con `<Navigate/>`. |
| `httpClient.apiRequest` | `services/httpClient.js` | Cliente HTTP central sobre `fetch`. Adjunta el header `Authorization: bearer <token>` cuando la petición es autenticada, serializa el body como JSON y transforma los fallos en errores legibles: error de red, respuesta inválida o `ok: false` de la API (usa el `message` del backend). La URL base sale de `VITE_APP_URL_BACKEND`. |
| `session.service` | `services/session.service.js` | Persistencia de sesión: `auth_token` en `localStorage`; `redirect_after_login` y `pending_invite_token` en `sessionStorage` (se consumen una sola vez). Permite retomar el flujo de invitación después del login. |
| `WorkspaceContext` | `contexts/WorkspaceContext.jsx` | Provider montado en `WorkspaceScreen`. Con `useWorkspaceData` carga en paralelo el workspace, sus miembros y sus canales, y comparte esos datos (más el rol del usuario y el canal seleccionado) con sidebar, topbar y chat. |
| `permissions.utils` | `utils/permissions.utils.js` | Reglas de permisos en UI espejo de las del backend: `canManageWorkspace` (owner/admin → editar, crear canales, invitar), `canDeleteWorkspace` (solo owner) y `canInviteAdmins` (solo owner). |

## Funcionalidades por componente

### Home (`HomeScreen`)
- `HomeNav`: barra superior con marca y navegación (decorativa).
- `WorkspaceList`: lista los workspaces del usuario (`GET /api/workspaces`) y enlaza a cada uno.
- Acceso a "Crear un nuevo espacio de trabajo" (`/workspaces/new`).

### Workspace (`WorkspaceScreen`)
- **`WorkspaceTopBar`**: nombre del workspace, botón de menú para abrir/cerrar la sidebar en mobile y buscador (decorativo).
- **`WorkspaceIconRail`**: rail lateral con el avatar del workspace, accesos decorativos (Slackbot, Inicio, Actividad, etc.) y el avatar del usuario actual con color propio (nombre decodificado del JWT con `useCurrentUser`).
- **`WorkspaceSidebar`**:
  - Panel de información del workspace (nombre y descripción).
  - Sección **Canales**: listado, selección del canal activo y botón "+" para crear canales (visible solo para `owner`/`admin`).
  - Sección **Miembros**: listado con avatar de color (`memberColor.util`) y rol (`Owner`, `Admin`, `Miembro`).
  - Acciones de gestión según rol: **editar** workspace (`EditWorkspaceModal`, owner/admin), **eliminar** (`DeleteWorkspaceModal`, solo owner) e **invitar miembros** (`InviteMemberModal`, owner/admin).
  - Estados de carga, error y lista vacía para canales y miembros.
- **`ChannelChat`** (chat del canal seleccionado):
  - `useChannelMessages` carga el historial (`GET .../messages`) y se suscribe al stream SSE (`GET .../messages/stream?auth_token=...`).
  - Los mensajes nuevos llegan en vivo; se deduplican por `message_id` (el mensaje propio ya se agrega al enviarlo).
  - `MessageComposer` para escribir y enviar mensajes (`POST .../messages`), con estado `sending` para evitar doble envío.
  - `MessageList` renderiza los mensajes con autor, fecha/hora (`date.utils`) y agrupación visual.
  - Aviso de error si se corta la conexión en vivo.

### Modales
- `CreateChannelModal`: crea un canal con nombre y descripción (`POST .../channels`) y refresca la lista.
- `InviteMemberModal`: invita por email con rol `user` o `admin` (la opción `admin` solo se ofrece al `owner`).
- `EditWorkspaceModal`: edita nombre/descripción (`PUT /api/workspaces/:id`) y refresca los datos.
- `DeleteWorkspaceModal`: confirma y elimina el workspace (`DELETE /api/workspaces/:id`).

### Flujo de invitación (`useJoinWorkspace`)
1. El invitado abre `/join-workspace?invite_token=...` desde el email.
2. Si no tiene sesión: se guarda el token (`pending_invite_token`) y la ruta pendiente, y se redirige a `/login`.
3. Tras el login, se vuelve a `/join-workspace`, se acepta la invitación (`POST /api/workspaces/invitations/accept`) y se redirige al workspace a los 2.5 s.
4. Maneja errores de token inválido/expirado, email que no coincide o membresía existente.

## Endpoints del Backend que consume

URL base: `VITE_APP_URL_BACKEND`. Las rutas autenticadas envían `Authorization: bearer <token>`.

| Servicio | Método | Endpoint | Uso en la UI |
|---|---|---|---|
| `authService.register` | POST | `/api/auth/register` | RegisterScreen |
| `authService.login` | POST | `/api/auth/login` | LoginScreen (guarda el JWT) |
| `authService.verifyEmail` | GET | `/api/auth/verify-email?verification_token=...` | VerifyEmailScreen |
| `authService.resendVerificationEmail` | GET | `/api/auth/verify-email/:email/resend` | ResendEmailVerificationScreen |
| `authService.forgotPassword` | POST | `/api/auth/forgot-password` | ForgotPasswordScreen |
| `authService.resetPassword` | POST | `/api/auth/reset-password` | ResetPasswordScreen |
| `workspaceService.getAllWorkspaces` | GET | `/api/workspaces` | HomeScreen / WorkspaceList |
| `workspaceService.createWorkspace` | POST | `/api/workspaces` | CreateWorkspaceScreen |
| `workspaceService.getWorkspaceById` | GET | `/api/workspaces/:id` | WorkspaceScreen (datos + rol del usuario) |
| `workspaceService.getWorkspaceMembers` | GET | `/api/workspaces/:id/members` | Sidebar (sección Miembros) |
| `workspaceService.updateWorkspace` | PUT | `/api/workspaces/:id` | EditWorkspaceModal |
| `workspaceService.deleteWorkspace` | DELETE | `/api/workspaces/:id` | DeleteWorkspaceModal |
| `workspaceService.createWorkspaceInvitation` | POST | `/api/workspaces/:id/invitations` | InviteMemberModal |
| `workspaceService.acceptWorkspaceInvitation` | POST | `/api/workspaces/invitations/accept` | JoinWorkspaceScreen |
| `channelService.getWorkspaceChannels` | GET | `/api/workspaces/:id/channels` | Sidebar (sección Canales) |
| `channelService.createChannel` | POST | `/api/workspaces/:id/channels` | CreateChannelModal |
| `channelService.getChannelMessages` | GET | `/api/workspaces/:id/channels/:channel_id/messages` | Chat (historial) |
| `channelService.sendChannelMessage` | POST | `/api/workspaces/:id/channels/:channel_id/messages` | MessageComposer |
| `channelService.subscribeToChannelMessages` | GET (SSE) | `/api/workspaces/:id/channels/:channel_id/messages/stream?auth_token=...` | Chat en vivo (`EventSource`; el JWT va por query porque `EventSource` no admite headers) |

## Puesta en marcha

### Requisitos

- Node.js.
- El [Backend](../Backend/README.md) del proyecto corriendo (por defecto en `http://localhost:8080`).

### Instalación

```bash
npm install
```

Crear un archivo `.env` en la raíz de `FrontEnd/` tomando como referencia `.env.example`:

```env
VITE_APP_URL_BACKEND='http://localhost:8080'
```

> Todas las variables de entorno de Vite deben empezar con `VITE_` para quedar expuestas al código cliente.

### Ejecución

```bash
npm run dev      # servidor de desarrollo con HMR (http://localhost:5173)
npm run build    # build de producción en dist/
npm run preview  # sirve el build de producción localmente
npm run lint     # ESLint sobre el proyecto
```

## Deploy

El proyecto incluye `vercel.json` con un rewrite de todas las rutas hacia `/` (`/(.*) → /`), necesario para que el enrutado del lado del cliente (BrowserRouter) funcione al recargar o entrar directo a una ruta como `/workspace/:id`. En Vercel debe configurarse la variable de entorno `VITE_APP_URL_BACKEND` apuntando al backend desplegado.