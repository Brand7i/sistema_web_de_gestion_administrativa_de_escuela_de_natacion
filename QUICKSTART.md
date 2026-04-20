# Guía de Inicio Rápido - Swimming School

## 🚀 Proyecto Completado

Sistema Web de Gestión Administrativa de Escuela de Natación desarrollado con:
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Base de Datos**: PostgreSQL

---

## 📋 Requisitos Previos

- Node.js v16+ 
- npm v8+
- PostgreSQL 12+ (para producción)

---

## 🔧 Configuración Inicial

### 1. Clonar el Repositorio

```bash
cd "c:\Users\BRANDON\Desktop\sistema de natacion\sistema_web_de_gestion_administrativa_de_escuela_de_natacion"
```

### 2. Instalar Dependencias

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

---

## ▶️ Ejecutar en Desarrollo

### Terminal 1 - Backend (Puerto 5000)

```bash
cd backend
npm run dev
```

**Salida esperada:**
```
✓ Server is running on http://localhost:5000
Environment: development
```

**Endpoints disponibles:**
- `GET http://localhost:5000/api/health` - Health check
- `GET http://localhost:5000/api/v1/students` - Estudiantes
- `GET http://localhost:5000/api/v1/courses` - Cursos
- `GET http://localhost:5000/api/v1/payments` - Pagos
- `GET http://localhost:5000/api/v1/enrollments` - Inscripciones

### Terminal 2 - Frontend (Puerto 3000)

```bash
cd frontend
npm run dev
```

**Salida esperada:**
```
VITE v4.5.14 ready in XXX ms
➜  Local: http://localhost:3000/
```

Abre en tu navegador: http://localhost:3000/

---

## 🏗️ Build para Producción

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

---

## 📁 Estructura del Proyecto

```
proyecto/
├── backend/                    # API Node.js + TypeScript
│   ├── src/
│   │   ├── controllers/        # Lógica por módulo
│   │   ├── models/             # Esquemas de datos
│   │   ├── services/           # Servicios de negocio
│   │   ├── routes/             # Rutas API v1
│   │   ├── middleware/         # Middleware personalizado
│   │   ├── config/             # Configuración
│   │   ├── database/           # Conexión PostgreSQL
│   │   ├── app.ts              # Express app
│   │   └── server.ts           # Entry point
│   ├── tests/                  # Pruebas unitarias
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React + Vite
│   ├── src/
│   │   ├── components/         # Componentes reutilizables
│   │   ├── pages/              # Páginas por módulo
│   │   ├── services/           # Servicios API
│   │   ├── context/            # React Context
│   │   ├── types/              # TypeScript types
│   │   ├── constants/          # Constantes app
│   │   ├── hooks/              # Custom hooks
│   │   ├── styles/             # Estilos globales
│   │   ├── App.tsx             # Root component
│   │   └── index.tsx           # Entry point
│   ├── public/                 # Assets estáticos
│   ├── index.html              # HTML template
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

---

## 🔌 Variables de Entorno

### Backend (.env)

```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=swimming_school
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
API_URL=http://localhost:5000
```

### Frontend (.env.local)

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Swimming School
```

---

## 📦 Scripts Disponibles

### Backend

```bash
npm run dev        # Desarrollo con hot-reload
npm run build      # Compilar TypeScript
npm start          # Ejecutar en producción
npm test           # Ejecutar tests
```

### Frontend

```bash
npm run dev        # Desarrollo con Vite
npm run build      # Build para producción
npm run preview    # Previsualizar build
npm run lint       # ESLint
```

---

## 🎯 Módulos Implementados

### ✓ Gestión de Estudiantes
- Registro de estudiantes
- Actualización de datos
- Consulta de estudiantes
- Listado y búsqueda

### ✓ Gestión de Cursos
- Administración de cursos
- Niveles disponibles
- Información de capacidad

### ✓ Inscripciones
- Formulario de inscripción
- Historial de inscripciones
- Control de asignaciones

### ✓ Pagos
- Registro de transacciones
- Historial de pagos
- Control de estados

### ✓ Dashboard
- Estadísticas principales
- Resumen de datos
- Panel de control

---

## 🧪 Testing

### Backend - Jest

```bash
npm test
```

### Frontend - Vite + TypeScript

```bash
npm run lint        # ESLint para quality
```

---

## 🐛 Resolución de Problemas

### Puerto 3000/5000 en uso

**Windows:**
```bash
netstat -ano | findstr :<puerto>
taskkill /PID <PID> /F
```

### Node modules corrupto

```bash
rm -r node_modules
npm install
```

### TypeScript errors

```bash
npm run build      # Backend
npm run build      # Frontend
```

---

## 📚 Documentación Adicional

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Express Documentation](https://expressjs.com)
- [Vite Documentation](https://vitejs.dev)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

---

## 🔐 Git Workflow

### Ramas
- `main` - Rama principal (producción)
- `brandon` - Rama de desarrollo (cambios actuales)

### Commits Actuales
```bash
git log --oneline
# 9527357 (HEAD -> brandon) fix: Resolve TypeScript compilation errors
# bc03527 fix: Clean up duplicate files and reorganize project structure
# 81cb60e refactor: Reorganize project structure with modular architecture
# 830ae42 feat: Complete project structure with backend and frontend modules
# 9035b3f (main) Initial commit: Project structure with backend and frontend folders
```

---

## ✅ Checklist de Estado

- [x] Estructura de carpetas creada
- [x] Configuración TypeScript (Frontend + Backend)
- [x] React Router configurado
- [x] Express API configurada
- [x] Modelos de datos definidos
- [x] Servicios API implementados
- [x] Componentes base creados
- [x] Errores de compilación corregidos
- [x] Servidores de desarrollo funcionando
- [x] Build de producción exitoso

---

## 🚀 Próximos Pasos

1. **Autenticación**: Implementar JWT/OAuth
2. **Base de Datos**: Crear migraciones con Prisma/TypeORM
3. **Validación**: Agregar Joi/Zod para validación
4. **Testing**: Tests unitarios e integración
5. **Deployment**: Configurar Docker y cloud deployment
6. **UI/UX**: Mejorar interfaz con componentes avanzados
7. **Performance**: Optimizar bundles y queries

---

## 📞 Soporte

Para reportar problemas o sugerencias, crea un issue en GitHub.

---

**Última actualización**: Abril 19, 2026
**Estado**: ✅ Listo para desarrollo
