import { Navigate } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion'

// Envuelve una página privada.
// roles = roles permitidos (si se omite, basta con tener sesión)
function RutaProtegida({ roles = [], children }) {
  const { usuario, rol } = useSesion()

  // Sin sesión: al login
  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  // Con sesión, pero sin el rol necesario: al inicio
  if (roles.length > 0 && !roles.includes(rol)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default RutaProtegida