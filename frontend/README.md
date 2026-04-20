# Swimming School - Frontend

Interfaz de usuario para el sistema de gestión administrativa de escuelas de natación.

## Estructura del Proyecto

```
frontend/
├── public/             # Archivos estaticos
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── pages/          # Páginas principales
│   ├── services/       # Servicios API
│   ├── styles/         # Estilos globales
│   ├── utils/          # Funciones utilitarias
│   ├── hooks/          # Custom React hooks
│   ├── App.tsx
│   └── index.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## Módulos de la Interfaz

### 1. Autenticación
- Login
- Gestión de sesión

### 2. Dashboard
- Panel principal
- Estadísticas
- Atajos rápidos

### 3. Gestión de Estudiantes
- Listado de estudiantes
- Formulario de registro
- Edición de datos
- Búsqueda y filtros

### 4. Gestión de Cursos
- Administración de cursos
- Programación de horarios
- Asignación de grupos
- Gestión de niveles

### 5. Inscripciones
- Formulario de inscripción
- Asignación de cupos
- Historial de inscripciones
- Confirmación de asignación

### 6. Pagos
- Registro de pagos
- Historial de transacciones
- Reportes de ingresos
- Seguimiento de cuotas

### 7. Reportes
- Reportes de estudiantes
- Reportes financieros
- Reportes de ocupación
- Exportación de datos

## Tecnologías

- **Librería UI**: React 18
- **Lenguaje**: TypeScript
- **Enrutamiento**: React Router v6
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Estilos**: CSS (CSS Modules)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build para Producción

```bash
npm run build
npm run preview
```

## Linting

```bash
npm run lint
```
