import { createClient } from '@supabase/supabase-js';

let cliente;

export function obtenerSupabase() {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Falta configurar la conexión con Supabase.');
  if (!cliente) {
    cliente = createClient(url, key, {
      // Por ahora solo se consulta el catálogo público; Auth se conectará aparte.
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  }
  return cliente;
}
