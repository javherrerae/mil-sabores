import { Link, useLocation, useParams } from 'react-router-dom'
import ResumenPedido from '../components/ResumenPedido'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'
import { OPCIONES_ENVIO, detallesAItems } from '../data/ordenes'

import '../css/estilos.css'
import '../css/bootstrap.min.css'

function CompraExitosa() {
  // logica
  const { id } = useParams()
  const location = useLocation()
  const esCompraNueva = location.pathname.startsWith('/compra-exitosa')

  // El cliente solo puede consultar SUS boletas
  const { data: boletas, loading, error } = useFetch(`${API_URL}/boletas/mias`)

  if (loading) {
    return (
      <main className="container py-5 text-center">
        <p>Cargando pedido...</p>
      </main>
    )
  }

  const boleta = Array.isArray(boletas)
    ? boletas.find((item) => item.id === Number(id))
    : null

  // No existe o no es de este usuario
  if (error || !boleta) {
    return (
      <main className="container py-5 text-center">
        <h1>Pedido no encontrado</h1>
        <Link to="/mis-pedidos" className="btn-marron">
          Ver mis pedidos
        </Link>
      </main>
    )
  }

  const opcionEnvio = OPCIONES_ENVIO.find((opcion) => opcion.valor === boleta.tipoEnvio)
  const fechaCompra = new Date(boleta.fecha).toLocaleDateString('es-CL')
  const fechaEntrega = new Date(`${boleta.fechaEntrega}T12:00:00`).toLocaleDateString('es-CL')

  // render
  return (
    <main className="container py-4">
      <div className="text-center mb-4">
        {esCompraNueva ? (
          <>
            <h1>¡Compra exitosa!</h1>
            <p>
              Gracias por tu compra, {boleta.nombreRecibe}. Pago simulado
              aprobado con la tarjeta terminada en {boleta.ultimos4}.
            </p>
          </>
        ) : (
          <h1>Detalle del pedido</h1>
        )}
        <p>
          N° de boleta: <strong>{boleta.id}</strong> · Fecha: {fechaCompra}
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-lg-6">
          <ResumenPedido
            items={detallesAItems(boleta)}
            subtotal={boleta.subtotal}
            costoEnvio={boleta.costoEnvio}
            descuento={boleta.descuento}
            total={boleta.total}
          />

          <section className="card p-4 mt-3">
            <h3>Datos de entrega</h3>
            <p className="mb-1">Recibe: {boleta.nombreRecibe}</p>
            <p className="mb-1">Dirección: {boleta.direccion}</p>
            <p className="mb-1">Fecha de entrega: {fechaEntrega}</p>
            <p className="mb-0">Entrega: {opcionEnvio?.texto}</p>
          </section>

          <div className="text-center mt-3">
            {esCompraNueva ? (
              <Link to="/catalogo" className="btn-marron">
                Seguir comprando
              </Link>
            ) : (
              <Link to="/mis-pedidos" className="btn-marron">
                Volver a mis pedidos
              </Link>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default CompraExitosa