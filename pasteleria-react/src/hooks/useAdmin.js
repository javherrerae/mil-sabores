import { useEffect, useState } from 'react'
import { esAdmin } from '../lib/authDemo'

// Hook personalizado: dice si el usuario con sesión es administrador
export function useAdmin() {
  const [admin, setAdmin] = useState(esAdmin)

  useEffect(() => {
    function actualizar() {
      setAdmin(esAdmin())
    }
    window.addEventListener('mil-sabores-sesion', actualizar)
    return () => window.removeEventListener('mil-sabores-sesion', actualizar)
  }, [])

  return admin
}