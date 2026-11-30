# VentasControl frontend

Aplicación Angular 17 para la entrega de Programación Visual. Incluye autenticación, categorías y productos con PrimeNG y un diseño personalizado a partir de Sakai 17.

Desde esta carpeta:

```powershell
npm ci
npm start
```

Abre http://localhost:4200. El backend debe estar funcionando en http://localhost:3000 para iniciar sesión y consultar los datos.

La URL de la API está en `src/environments/environment.development.ts`. La configuración de producción está en `src/environments/environment.ts` y debe ajustarse si se despliega el proyecto en otro servidor.

Para compilar:

```powershell
npm run build
```

Los pasos completos para crear la base de datos, configurar las variables y ejecutar ambos proyectos están en el [README principal](../README.md).

La personalización visual está en `src/styles/_ventascontrol.scss`; la lógica de formularios, servicios y rutas se mantiene en `src/app`.
