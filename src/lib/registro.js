import { generos } from './catalogo';

export function formatearFecha(texto) {
  const numeros = texto.replace(/\D/g, '').slice(0, 8);
  return [numeros.slice(0, 2), numeros.slice(2, 4), numeros.slice(4)].filter(Boolean).join('/');
}

export function fechaNacimientoValida(texto, hoy = new Date()) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) return false;
  const [dia, mes, anio] = texto.split('/').map(Number);
  const fecha = new Date(0);
  fecha.setFullYear(anio, mes - 1, dia);
  fecha.setHours(0, 0, 0, 0);
  return (
    anio > 0 &&
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia &&
    fecha <= hoy
  );
}

export function validarRegistro(datos, provinciasPorComunidad) {
  if (!datos.usuario.trim()) return 'Introduce un nombre de usuario.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim()))
    return 'Introduce un correo electrónico válido.';
  if (datos.contrasena.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
  if (datos.contrasena !== datos.confirmacion) return 'Las contraseñas no coinciden.';
  if (!fechaNacimientoValida(datos.fecha))
    return 'Introduce una fecha de nacimiento válida (dd/mm/aaaa), que no sea futura.';
  if (!generos.includes(datos.genero)) return 'Selecciona tu género favorito.';
  if (!provinciasPorComunidad[datos.comunidad]) return 'Selecciona tu comunidad autónoma.';
  if (!provinciasPorComunidad[datos.comunidad].includes(datos.provincia))
    return 'Selecciona tu provincia.';
  if (!datos.terminos) return 'Debes aceptar los términos y condiciones para continuar.';
  return '';
}
