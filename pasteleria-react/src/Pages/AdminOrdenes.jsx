import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'
import { OPCIONES_ENVIO, detallesAItems } from '../data/ordenes'
import ResumenPedido from '../components/ResumenPedido'

function AdminOrdenes() {
  // logica
  const { data: boletas, loading, error } = useFetch(`${API_URL}/boletas`)
  const [seleccionada, setSeleccionada] = useState(null)

  // Las más recientes primero
  const lista = Array.isArray(boletas)
    ? [...boletas].sort((a, b) => b.id - a.id)
    : []

  if (loading) return <p>Cargando órdenes...</p>
  if (error) return <p className="alert alert-danger">No fue posible cargar las órdenes.</p>

  // render
  return (
    <div>
      <h1 className="h3">Órdenes</h1>
      <p className="text-muted">{lista.length} órdenes registradas.</p>

      {/* Detalle de la orden seleccionada */}
      {seleccionada && (
        <div className="row g-3 mb-4">
          <div className="col-12 col-lg-6">
            <ResumenPedido
              items={detallesAItems(seleccionada)}
              subtotal={seleccionada.subtotal}
              costoEnvio={seleccionada.costoEnvio}
              descuento={seleccionada.descuento}
              total={seleccionada.total}
            />
          </div>
          <div className="col-12 col-lg-6">
            <section className="card p-4 h-100">
              <div className="d-flex justify-content-between">
                <h3 className="h5">Boleta N° {seleccionada.id}</h3>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Cerrar detalle"
                  onClick={() => setSeleccionada(null)}
                />
              </div>
              <p className="mb-1">
                Cliente: {seleccionada.usuario.nombre} ({seleccionada.usuario.email})
              </p>
              <p className="mb-1">
                Fecha de compra: {new Date(seleccionada.fecha).toLocaleString('es-CL')}
              </p>
              <p className="mb-1">Recibe: {seleccionada.nombreRecibe}</p>
              <p className="mb-1">Dirección: {seleccionada.direccion}</p>
              <p className="mb-1">
                Entrega: {OPCIONES_ENVIO.find((op) => op.valor === seleccionada.tipoEnvio)?.texto}
                {' '}el {new Date(`${seleccionada.fechaEntrega}T12:00:00`).toLocaleDateString('es-CL')}
              </p>
              <p className="mb-0">Pago: tarjeta terminada en {seleccionada.ultimos4}</p>
            </section>
          </div>
        </div>
      )}

      {lista.length === 0 ? (
        <p>Aún no hay órdenes.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle bg-white">
            <thead>
              <tr>
                <th>N°</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Entrega</th>
                <th>Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((boleta) => (
                <tr key={boleta.id}>
                  <td>{boleta.id}</td>
                  <td>{new Date(boleta.fecha).toLocaleDateString('es-CL')}</td>
                  <td>{boleta.usuario.nombre}</td>
                  <td>{boleta.tipoEnvio === 'domicilio' ? 'Domicilio' : 'Retiro'}</td>
                  <td>${boleta.total.toLocaleString('es-CL')}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setSeleccionada(boleta)}
                    >
                      Ver detalle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminOrdenes