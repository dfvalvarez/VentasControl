# VentasControl

Proyecto académico de Programación Visual con NestJS, Angular 17 y PostgreSQL. Este repositorio reúne el backend y el frontend en una sola descarga.

## Estructura

```text
VentasControl/
├── ventascontrol-backend/    API REST, entidades y migraciones
└── front-ventascontrol/      Aplicación Angular con PrimeNG
```

## Alcance de la entrega

- Registro e inicio de sesión con contraseñas cifradas mediante bcrypt y autenticación JWT.
- Opción Recuérdame, cierre de sesión y protección de navegación en Angular.
- CRUD de categorías y productos, con categoría, precio, stock, imagen mediante URL y estado activo/inactivo.
- Búsqueda, ordenación y paginación de productos desde PostgreSQL, combinadas con filtros por categoría y estado.
- Exportación CSV compatible con Excel en español. Exporta todos los resultados de los filtros actuales.
- Swagger y migraciones de base de datos.
- Diseño personalizado sobre los componentes de PrimeNG y la estructura de Sakai.

La recuperación de contraseña aparece deshabilitada por decisión del alcance de esta entrega. Las pantallas de nueva venta e historial conservan su estructura inicial; el flujo de ventas desde Angular y los reportes quedan pendientes. Los roles administrador y vendedor están definidos en los usuarios; falta completar las restricciones de operaciones por rol.

## Requisitos

- Git.
- Node.js 20.19.0, versión usada para trabajar con Angular 17.
- npm.
- PostgreSQL; el proyecto se verificó con PostgreSQL 17.

Angular CLI está incluido entre las dependencias del frontend. Los comandos `npm start` y `npm run build` utilizan la instalación local del proyecto.

## Descargar

Desde una carpeta que todavía no contenga otra carpeta llamada VentasControl:

```powershell
git clone https://github.com/dfvalvarez/VentasControl.git
cd VentasControl
```

## Preparar la base de datos

Inicia el servicio de PostgreSQL. En pgAdmin, abre Query Tool conectado a una base existente, como `postgres`, y ejecuta una sola vez:

```sql
CREATE DATABASE ventascontrol;
```

## Ejecutar el backend

Desde la raíz del repositorio:

```powershell
cd ventascontrol-backend
npm ci
Copy-Item .env.development.example .env.development
```

Edita `.env.development` y reemplaza `DATABASE_PASSWORD` por la contraseña de tu instalación. Reemplaza también `JWT_SECRET` por un secreto propio. Puedes generar uno desde la terminal:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Después ejecuta:

```powershell
npm run migration:run
npm run start:dev
```

Las migraciones crean el esquema inicial y añaden los campos de imagen y estado del producto. TypeORM registra cuáles ya ejecutó; ejecutar el comando nuevamente solo aplica las pendientes.

- API: http://localhost:3000
- Swagger: http://localhost:3000/docs

Deja esta terminal abierta.

## Ejecutar el frontend

Abre otra terminal en la raíz del repositorio:

```powershell
cd front-ventascontrol
npm ci
npm start
```

Abre http://localhost:4200. Deja también esta terminal abierta.

## Primera prueba

1. En el login, pulsa Crear una cuenta y registra un usuario.
2. Inicia sesión con ese correo y contraseña.
3. Crea una categoría, por ejemplo Bebidas.
4. Crea un producto vinculado a esa categoría.
5. Prueba editarlo, buscarlo, filtrar la tabla y exportar el CSV.

Los usuarios y productos de otra máquina no se descargan con GitHub. La base nueva comienza vacía y las cuentas creadas mediante registro tienen el rol vendedor por defecto.

## Peticiones protegidas y filtros

En Swagger, ejecuta `POST /auth/login`, copia el valor `token` de la respuesta y úsalo en Authorize. Desde Angular, el interceptor HTTP añade el encabezado automáticamente para las rutas protegidas de la API.

```http
Authorization: Bearer TU_TOKEN
```

Ejemplo de búsqueda y paginación:

```http
GET /productos/back?q=agua&sort=asc&page=1&limit=5
```

La respuesta incluye `data`, `total`, `page`, `last_page` y `limit`. También se admiten `sortBy`, `categoriaId` y `estado`.

Hay ejemplos de peticiones en `ventascontrol-backend/docs/rest/productos.rest`; el token de ese archivo es un marcador que debes reemplazar únicamente para tus pruebas locales.

## Compilación

En cada proyecto, por separado:

```powershell
npm run build
```

El frontend puede mostrar advertencias de tamaño del paquete y de CommonJS por SweetAlert2. No impiden generar la compilación.

## Variables y archivos locales

Los archivos `.env` reales, `node_modules`, los compilados y los respaldos de Git están excluidos del repositorio. Se incluyen archivos `.env.*.example` para configurar otra máquina.

## Recursos de interfaz

La base de la interfaz utiliza Sakai 17 y PrimeNG 17. La personalización principal está en `front-ventascontrol/src/styles/_ventascontrol.scss`. La licencia original de Sakai se conserva en `front-ventascontrol/src/assets/layout/LICENSE-SAKAI.md`.
