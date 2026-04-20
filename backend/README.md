# Swimming School - Backend

API REST para la gestión administrativa de escuelas de natación.

## Estructura del Proyecto

```
backend/
├── src/
│   ├── config/         # Configuracion de la aplicacion
│   ├── controllers/    # Controladores de rutas
│   ├── models/         # Modelos de datos
│   ├── routes/         # Definicion de rutas
│   ├── services/       # Logica de negocios
│   ├── middleware/     # Middleware personalizado
│   └── utils/          # Utilidades
├── tests/              # Pruebas unitarias
├── package.json
├── tsconfig.json
└── README.md
```

## Módulos del Sistema

### 1. Gestión de Estudiantes
- Registro de estudiantes
- Actualización de datos
- Consulta de estudiantes
- Eliminación de registros

### 2. Gestión de Cursos y Horarios
- Administración de cursos
- Organización de horarios
- Asignación de profesores
- Control de niveles

### 3. Control de Cupos
- Registro de disponibilidad
- Validación de capacidad
- Asignación de cupos
- Reportes de ocupación

### 4. Seguimiento de Pagos e Inscripciones
- Registro de pagos
- Control de inscripciones
- Historial de transacciones
- Reportes financieros

## Tecnologías

- **Runtime**: Node.js
- **Lenguaje**: TypeScript
- **Framework**: Express.js
- **Base de Datos**: PostgreSQL
- **ORM**: (A definir - TypeORM/Prisma)

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Testing

```bash
npm test
```
