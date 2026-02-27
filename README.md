# 📋 Gestor de Tareas

Aplicación web full stack para gestión de tareas personales, construida con React, Node.js, TypeScript y MongoDB.

![Dashboard Modo Claro](screenshots/dashboard-light.png)
![Dashboard Modo Oscuro](screenshots/dashboard-dark.png)

---

## ✨ Características

- 🔐 **Autenticación completa** — registro, login y logout con JWT
- ✅ **CRUD de tareas** — crear, editar, eliminar y marcar como completadas
- 📋 **Subtareas** — cada tarea puede tener subtareas con barra de progreso
- 🔔 **Notificaciones** — alertas por fecha límite (vencidas, hoy, mañana)
- 🔍 **Búsqueda en tiempo real** — por título, descripción y categoría
- 🎛️ **Filtros** — por estado (pendiente/completada) y prioridad
- 📊 **Estadísticas** — resumen visual de tareas en tiempo real
- 🌙 **Dark mode** — toggle entre modo claro y oscuro con persistencia
- 🖱️ **Drag & drop** — reordenar tareas arrastrando

---

## 🛠️ Stack Tecnológico

### Frontend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 18 | UI |
| TypeScript | 5 | Tipado estático |
| Tailwind CSS | 4 | Estilos |
| Vite | 7 | Bundler |
| @dnd-kit | latest | Drag & drop |
| @headlessui/react | latest | Modales |
| date-fns | latest | Manejo de fechas |
| lucide-react | latest | Íconos |
| axios | latest | HTTP client |

### Backend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| Node.js | 18+ | Runtime |
| Express | 4 | Framework HTTP |
| TypeScript | 5 | Tipado estático |
| MongoDB | 6 | Base de datos |
| Mongoose | 8 | ODM |
| JWT | latest | Autenticación |
| bcryptjs | latest | Hash de contraseñas |

---

## 📁 Estructura del Proyecto

```
gestor-de-tareas/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   ├── TaskFilters.tsx
│   │   │   ├── TaskStats.tsx
│   │   │   ├── TaskSearch.tsx
│   │   │   ├── TaskSearch.tsx
│   │   │   ├── DueDateBanner.tsx
│   │   │   └── SortableTaskCard.tsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.tsx
│   │   │   ├── TaskContext.tsx
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/
│   │   │   └── useNotifications.ts
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   └── DashboardPage.tsx
│   │   ├── services/
│   │   │   ├── api.ts
│   │   │   └── taskService.ts
│   │   └── types/
│   │       └── index.ts
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.ts
│
└── backend/
    ├── src/
    │   ├── controllers/
    │   │   ├── authController.ts
    │   │   └── taskController.ts
    │   ├── middleware/
    │   │   └── auth.ts
    │   ├── models/
    │   │   ├── User.ts
    │   │   └── Task.ts
    │   └── routes/
    │       ├── auth.ts
    │       └── tasks.ts
    ├── .env
    └── tsconfig.json
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- MongoDB (local o Atlas)
- npm o yarn

### 1. Clonar el repositorio

```bash
git clone https://github.com/Gonza28fq/gestor-de-tareas.git
cd gestor-de-tareas
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

Crear el archivo `.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gestor-tareas
JWT_SECRET=tu_secret_key_aqui
JWT_EXPIRES_IN=7d
```

Iniciar el servidor:

```bash
npm run dev
```

### 3. Configurar el Frontend

```bash
cd frontend
npm install
```

Crear el archivo `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Iniciar la aplicación:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 📡 Endpoints de la API

### Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/register` | Registrar nuevo usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/me` | Obtener usuario actual |

### Tareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/tasks` | Obtener todas las tareas |
| GET | `/api/tasks/:id` | Obtener tarea por ID |
| POST | `/api/tasks` | Crear nueva tarea |
| PUT | `/api/tasks/:id` | Actualizar tarea |
| DELETE | `/api/tasks/:id` | Eliminar tarea |
| GET | `/api/tasks/stats` | Obtener estadísticas |

### Subtareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/tasks/:id/subtasks` | Agregar subtarea |
| PUT | `/api/tasks/:id/subtasks/:subtaskId` | Toggle subtarea |
| DELETE | `/api/tasks/:id/subtasks/:subtaskId` | Eliminar subtarea |

---

## 👤 Autor

**Gonzalo Iván Pedraza**
Full Stack Developer | Tucumán, Argentina

- Portfolio: [gonza28fq.github.io](https://gonza28fq.github.io)
- GitHub: [@Gonza28fq](https://github.com/Gonza28fq)
- LinkedIn: [Gonzalo Pedraza](https://www.linkedin.com/in/gonzalo-pedraza-b8b568298)
- Email: gonza280797@hotmail.com

---

## 📄 Licencia

MIT License — libre para usar y modificar.
