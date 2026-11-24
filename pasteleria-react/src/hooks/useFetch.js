import { useState, useEffect } from 'react';
import { obtenerToken } from '../lib/auth';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controladorAbortar = new AbortController();
    setLoading(true);

    // Extensión 1: si hay sesión, se envía el token
    const token = obtenerToken();
    const encabezados = token ? { Authorization: `Bearer ${token}` } : {};

    fetch(url, { signal: controladorAbortar.signal, headers: encabezados })
      .then((res) => {
        // Extensión 2: un 401, 403 o 404 se trata como error
        if (!res.ok) throw new Error('Error ' + res.status);
        return res.json();
      })
      .then((datos) => setData(datos))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => {
        // Extensión 3: una petición cancelada no apaga el "cargando" de la nueva
        if (!controladorAbortar.signal.aborted) setLoading(false);
      });

    return () => controladorAbortar.abort();
  }, [url]);

  return { data, loading, error };
}