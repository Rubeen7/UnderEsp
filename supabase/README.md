# Catálogo de UnderEsp

Proyecto: [UnderEsp](https://supabase.com/dashboard/project/fgolfuxxjjwomdvmwluy), organización Rubx Company, región eu-west-1.

## Configuración local

Copia `.env.example` a `.env.local` y completa la URL y la clave **publishable** del proyecto. Reinicia Expo si estaba abierto al cambiar las variables. Nunca uses claves secretas ni `service_role` en la aplicación.

## Datos y permisos

- `artistas`: catálogo de Inicio y Explorar. `destacado_inicio` selecciona los descubrimientos de Inicio (máximo tres); `orden` determina el orden. `imagen_path` es el nombre del archivo en el bucket `artistas` y `posicion_imagen` conserva el encuadre opcional.
- `comunidades`: 17 comunidades y las ciudades autónomas de Ceuta y Melilla.
- `provincias`: 50 provincias y las dos ciudades autónomas, vinculadas mediante `comunidad_id`.
- Bucket público `artistas`: ocho fotos. La lectura de imágenes es pública; la aplicación no tiene permisos de subida, modificación ni borrado.

Las tres tablas tienen RLS y permisos de solo lectura para visitantes y usuarios autenticados. Las modificaciones del catálogo se hacen desde el panel de Supabase con acceso administrativo. No hay un catálogo local alternativo: si una consulta falla, la interfaz muestra un error y permite reintentar.

La migración de `migrations/` conserva el esquema y los datos iniciales. Las fotos se han cargado a través de Storage; para reproducir el proyecto, sube allí los archivos de `assets/artists/` con sus nombres originales. No insertes registros en `storage.objects` manualmente.

Esta integración consulta el catálogo. El login y la creación de cuentas todavía muestran sus avisos provisionales y no envían credenciales a Supabase Auth.
