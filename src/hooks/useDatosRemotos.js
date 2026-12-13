import { useCallback, useEffect, useState } from 'react';

/** @template T @param {(signal: AbortSignal) => Promise<T>} cargar @param {T} inicial */
export default function useDatosRemotos(cargar, inicial) {
  const [datos, setDatos] = useState(inicial);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [intento, setIntento] = useState(0);
  const reintentar = useCallback(() => {
    setCargando(true);
    setError(false);
    setIntento((valor) => valor + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let activo = true;
    const timeout = setTimeout(() => controller.abort(), 15000);
    cargar(controller.signal)
      .then((resultado) => {
        if (activo) setDatos(resultado);
      })
      .catch(() => {
        if (activo) setError(true);
      })
      .finally(() => {
        clearTimeout(timeout);
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [cargar, intento]);

  return { datos, cargando, error, reintentar };
}
