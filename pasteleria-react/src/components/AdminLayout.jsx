import { Link, NavLink, useNavigate } from 'react-router-dom'
import { cerrarSesion } from '../lib/auth'
import { useSesion } from '../hooks/useSesion'

import '../css/bootstrap.min.css'
import '../css/admin.css'

// Cada enlace indica qué roles pueden verlo
const enlaces = [
  { to: '/admin', texto: 'Dashboard', roles: ['ADMIN'] },
  { to: '/admin/ordenes', texto: 'Órdenes', roles: ['ADMIN', 'VENDEDOR'] },
  { to: '/admin/productos', texto: 'Productos', roles: ['ADMIN', 'VENDEDOR'] },
  { to: '/admin/categorias', texto: 'Categorías', roles: ['ADMIN'] },
  { to: '/admin/usuarios', texto: 'Usuarios', roles: ['ADMIN'] }
]

function AdminLayout({ children }) {
  // logica
  const navigate = useNavigate()
  const { usuario, rol } = useSesion()

  // Solo se muestran los enlaces permitidos para el rol del usuario
  const enlacesVisibles = enlaces.filter((enlace) => enlace.roles.includes(rol))

  function salir() {
    cerrarSesion()
    navigate('/login')
  }

  // render
  return (
    <div
      className="d-flex my-3 rounded overflow-hidden shadow-sm"
      style={{ minHeight: '80vh' }}
    >
      <aside
        className="admin-lateral p-3 d-flex flex-column"
        style={{ width: '230px' }}
      >
        <h2 className="h5 mb-1">Mil Sabores</h2>
        <p className="small mb-4">
          {rol === 'ADMIN' ? 'Administrador' : 'Vendedor'}: {usuario?.nombre}
        </p>

        <nav className="nav flex-column gap-1 flex-grow-1">
          {enlacesVisibles.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.to === '/admin'}
              className={({ isActive }) =>
                'nav-link admin-enlace rounded' + (isActive ? ' activo' : '')
              }
            >
              {enlace.texto}
            </NavLink>
          ))}
        </nav>

        <Link to="/Perfil" className="btn admin-boton-tienda mb-2">
          Mi cuenta
        </Link>
        <Link to="/" className="btn admin-boton-tienda mb-2">
          Tienda
        </Link>
        <button type="button" className="btn admin-boton-salir" onClick={salir}>
          Cerrar sesión
        </button>
      </aside>

      <main className="flex-grow-1 admin-contenido p-4">{children}</main>
    </div>
  )
}

export default AdminLayout