# UnderEsp

Aplicación para descubrir artistas de la escena underground española. Está hecha con Expo, React Native y JavaScript, con navegación mediante Expo Router y datos en Supabase.

## Puesta en marcha

1. Instalar las dependencias con `npm ci`.
2. Copiar `.env.example` a `.env.local` y completar la URL y la clave pública de Supabase.
3. Ejecutar `npm run web` para abrir la versión web, o `npm start` para usar Expo.

Si cambian las variables de entorno, hay que reiniciar el servidor.

## Organización

- `src/app`: pantallas y rutas. Inicio está en `index.js`, el login en `about.js` y el registro en `registro.js`.
- `src/components`: tarjetas, navegación, formularios y otros elementos de las pantallas.
- `src/services`: consultas de artistas y ubicaciones a Supabase.
- `src/hooks/useDatosRemotos.js`: carga de datos, errores y reintentos.
- `src/lib`: colores, fuentes, validaciones y conexión a Supabase.
- `supabase`: esquema de la base de datos y configuración del catálogo.
- `assets`: logo, fuentes e imágenes originales.

## Estado actual

Inicio y Explorar muestran los artistas de Supabase. Se pueden filtrar por género y buscar por nombre. El registro obtiene las comunidades y provincias de la misma base de datos.

Los formularios comprueban los campos, pero el inicio de sesión, el registro de cuentas y la recuperación de contraseña todavía no están conectados a Supabase Auth. Los perfiles de artistas y Favoritos están pendientes. El bloque «Para ti» es solo una presentación visual.

## Comprobaciones

```bash
npm run lint
npm run typecheck
```

El proyecto usa JavaScript. TypeScript se utiliza para detectar errores de tipos, sin generar archivos compilados.

Más información: [base de datos](supabase/README.md) y [fuentes de las imágenes](assets/artists/README.md).
