import { obtenerSupabase } from '../lib/supabase';

async function consultarArtistas(signal, soloInicio = false) {
  const supabase = obtenerSupabase();
  let consulta = supabase
    .from('artistas')
    .select('id,nombre,ciudad,genero,imagen_path,posicion_imagen')
    .order('orden')
    .order('id');
  if (soloInicio) consulta = consulta.eq('destacado_inicio', true).limit(3);
  const { data, error } = await consulta.abortSignal(signal);
  if (error) throw error;
  return data.map((artista) => ({
    id: artista.id,
    nombre: artista.nombre,
    ciudad: artista.ciudad,
    genero: artista.genero,
    imagen: artista.imagen_path
      ? supabase.storage.from('artistas').getPublicUrl(artista.imagen_path).data.publicUrl
      : null,
    posicionImagen: artista.posicion_imagen || undefined,
  }));
}

export const obtenerArtistas = (signal) => consultarArtistas(signal);
export const obtenerArtistasInicio = (signal) => consultarArtistas(signal, true);
