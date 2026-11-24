import { useEffect, useState } from 'react'
import { obtenerSesion } from '../lib/auth'

// Hook personalizado: entrega el usuario y su rol,
// y se actualiza cada vez que se inicia o cierra sesión
export function useSesion() {
  const [sesion, setSesion] = useState(obtenerSesion)

  useEffect(() => {
    function actualizar() {
      setSesion(obtenerSesion())
    }
    window.addEventListener('mil-sabores-sesion', actualizar)
    return () => window.removeEventListener('mil-sabores-sesion', actualizar)
  }, [])

  return {
    usuario: sesion?.usuario ?? null,
    rol: sesion?.usuario?.rol ?? null
  }
}