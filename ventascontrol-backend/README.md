# VentasControl backend

API REST con NestJS, TypeORM y PostgreSQL. Usa proveedores de repositorios basados en DataSource, siguiendo el patrón de las clases.

## Inicio local

Con PostgreSQL activo y una base llamada ventascontrol:

```powershell
npm ci
Copy-Item .env.development.example .env.development
```

Edita la contraseña de PostgreSQL y el secreto JWT del archivo recién creado. Después ejecuta:

```powershell
npm run migration:run
npm run start:dev
```

Swagger está disponible en http://localhost:3000/docs.

## Modelo de datos

- Usuario y perfil: relación uno a uno.
- Categoría y productos: relación uno a muchos.
- Usuario y ventas: relación uno a muchos.
- Venta y detalles: relación uno a muchos.
- Ventas y productos: relación muchos a muchos mediante detalle_ventas, que guarda cantidad, precio unitario y subtotal.

Se utiliza `synchronize: false`. La estructura se administra mediante migraciones.

## Migraciones

```powershell
npm run migration:run
```

El comando aplica solamente las migraciones pendientes. La primera crea las tablas y relaciones; la segunda incorpora imagen y estado del producto y descripciones de tipo text.

Para generar una migración a partir de cambios de entidades:

```powershell
npm run migration:generate
```

Revisa el SQL generado antes de aplicarlo. Para revertir la última migración existe `npm run migration:revert`; la reversión de columnas elimina los datos contenidos en ellas.

## Autenticación

`POST /auth/register` y `POST /auth/login` son públicos. El login devuelve un objeto con `token`. Los controladores de usuarios, perfiles, categorías, productos, ventas y detalles de ventas requieren `Authorization: Bearer TOKEN`.

La autenticación valida credenciales con bcrypt y firma tokens JWT con expiración. Las respuestas de usuarios excluyen el hash de la contraseña.

## Productos

`GET /productos/back` permite buscar, ordenar y paginar. Los parámetros disponibles son `q`, `page`, `limit`, `sort`, `sortBy`, `categoriaId` y `estado`. Las peticiones de ejemplo están en `docs/rest/productos.rest`.

Un producto con ventas registradas no puede eliminarse para conservar el historial.

Los pasos para descargar y ejecutar todo el sistema están en el [README principal](../README.md).
