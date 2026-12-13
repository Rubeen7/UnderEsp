import { obtenerSupabase } from '../lib/supabase';

export async function obtenerUbicaciones(signal) {
  const { data, error } = await obtenerSupabase()
    .from('comunidades')
    .select('nombre,provincias(nombre)')
    .order('orden')
    .abortSignal(signal);
  if (error) throw error;
  if (!data.length) throw new Error('El catálogo de ubicaciones está vacío.');
  return Object.fromEntries(
    data.map((comunidad) => [
      comunidad.nombre,
      comunidad.provincias
        .map((provincia) => provincia.nombre)
        .sort((a, b) => a.localeCompare(b, 'es')),
    ])
  );
}
