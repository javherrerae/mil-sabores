import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'

import '../css/estilos.css'
import '../css/bootstrap.min.css'

function MisPedidos() {
  // logica
  const { data: boletas, loading, error } = useFetch(`${API_URL}/boletas/mias`)

  // Las más recientes primero
  const lista = Array.isArray(boletas)
    ? [...boletas].sort((a, b) => b.id - a.id)
    : []

  if (loading) {
    return (
      <main className="container py-5 text-center">
        <p>Cargando pedidos...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="container py-5 text-center">
        <p className="alert alert-danger">No fue posible cargar tus pedidos.</p>
      </main>
    )
  }

  // render
  return (
    <main className="container py-4">
      <h1 className="mb-4">Mis pedidos</h1>

      {lista.length === 0 ? (
        <p>
          Aún no tienes compras. <Link to="/catalogo">Ver catálogo</Link>
        </p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>N° boleta</th>
                <th>Fecha</th>
                <th>Productos</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((boleta) => (
                <tr key={boleta.id}>
                  <td>{boleta.id}</td>
                  <td>{new Date(boleta.fecha).toLocaleDateString('es-CL')}</td>
                  <td>{boleta.detalles.reduce((suma, detalle) => suma + detalle.cantidad, 0)}</td>
                  <td>${boleta.total.toLocaleString('es-CL')}</td>
                  <td>
                    <Link to={`/pedido/${boleta.id}`}>Ver detalle</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link to="/Perfil">← Volver a mi cuenta</Link>
    </main>
  )
}

export default MisPedidos