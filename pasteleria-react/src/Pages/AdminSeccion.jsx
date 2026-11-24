import { Link, useParams } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion'
import AdminOrdenes from './AdminOrdenes'
import AdminProductos from './AdminProductos'
import AdminCategorias from './AdminCategorias'
import AdminUsuarios from './AdminUsuarios'

// Cada sección indica qué componente muestra y qué roles pueden verla
const secciones = {
  ordenes: { componente: AdminOrdenes, roles: ['ADMIN', 'VENDEDOR'] },
  productos: { componente: AdminProductos, roles: ['ADMIN', 'VENDEDOR'] },
  categorias: { componente: AdminCategorias, roles: ['ADMIN'] },
  usuarios: { componente: AdminUsuarios, roles: ['ADMIN'] }
}

function AdminSeccion() {
  // logica
  const { seccion } = useParams()
  const { rol } = useSesion()
  const datos = secciones[seccion]

  if (!datos) {
    return (
      <div>
        <h1 className="h3">Sección no encontrada</h1>
        <Link to="/admin/ordenes">Volver al panel</Link>
      </div>
    )
  }

  // Restricción por rol: aunque escriba la URL a mano, no puede entrar
  if (!datos.roles.includes(rol)) {
    return (
      <div>
        <h1 className="h3">Acceso restringido</h1>
        <p className="text-muted">No tienes permisos para ver esta sección.</p>
      </div>
    )
  }

  // render
  const Componente = datos.componente
  return <Componente />
}

export default AdminSeccion