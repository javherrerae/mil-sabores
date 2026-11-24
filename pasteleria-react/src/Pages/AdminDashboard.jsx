import { Link } from 'react-router-dom'
import TarjetaResumen from '../components/TarjetaResumen'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'

const accesos = [
  { to: '/admin/ordenes', titulo: 'Órdenes', texto: 'Gestión y seguimiento de las órdenes de compra.' },
  { to: '/admin/productos', titulo: 'Productos', texto: 'Inventario y detalle de los productos.' },
  { to: '/admin/categorias', titulo: 'Categorías', texto: 'Organización de los productos por categoría.' },
  { to: '/admin/usuarios', titulo: 'Usuarios', texto: 'Cuentas de usuario y sus roles.' },
  { to: '/Perfil', titulo: 'Mi cuenta', texto: 'Datos personales del administrador.' }
]

function AdminDashboard() {
  // logica: datos reales desde el backend
  const { data: productos } = useFetch(`${API_URL}/productos`)
  const { data: boletas } = useFetch(`${API_URL}/boletas`)
  const { data: usuarios } = useFetch(`${API_URL}/usuarios`)

  const listaProductos = Array.isArray(productos) ? productos : []
  const listaBoletas = Array.isArray(boletas) ? boletas : []
  const listaUsuarios = Array.isArray(usuarios) ? usuarios : []

  const totalVentas = listaBoletas.reduce((suma, boleta) => suma + boleta.total, 0)
  const criticos = listaProductos.filter((producto) => producto.stock <= 3).length

  const resumen = [
    { titulo: 'Compras', valor: listaBoletas.length, detalle: `Ventas: $${totalVentas.toLocaleString('es-CL')}`, color: 'primary' },
    { titulo: 'Productos', valor: listaProductos.length, detalle: `${criticos} con stock crítico`, color: 'success' },
    { titulo: 'Usuarios', valor: listaUsuarios.length, detalle: 'Cuentas registradas', color: 'secondary' }
  ]

  // render
  return (
    <div>
      <h1 className="h3">Dashboard</h1>
      <p className="text-muted">Resumen de la actividad de la tienda.</p>

      <div className="row g-3 mb-4">
        {resumen.map((dato) => (
          <div className="col-12 col-md-4" key={dato.titulo}>
            <TarjetaResumen
              titulo={dato.titulo}
              valor={dato.valor}
              detalle={dato.detalle}
              color={dato.color}
            />
          </div>
        ))}
      </div>

      <div className="row g-3">
        {accesos.map((acceso) => (
          <div className="col-12 col-md-6 col-lg-4" key={acceso.to}>
            <Link to={acceso.to} className="card h-100 text-decoration-none text-dark">
              <div className="card-body">
                <h2 className="h6">{acceso.titulo}</h2>
                <p className="mb-0 small text-muted">{acceso.texto}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard