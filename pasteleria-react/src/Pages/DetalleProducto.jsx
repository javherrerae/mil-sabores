import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'
import { agregarAlCarrito } from '../data/carrito'
import PrecioProducto from '../components/PrecioProducto'

import '../css/estilos.css'
import '../css/bootstrap.min.css'

function DetalleProducto() {
  // logica
  const { id } = useParams()
  const { data: producto, loading, error } = useFetch(`${API_URL}/productos/${id}`)

  const [cantidad, setCantidad] = useState(1)
  const [mensaje, setMensaje] = useState('')

  function restar() {
    setCantidad((anterior) => Math.max(1, anterior - 1))
  }

  function sumar() {
    // no se puede pedir más de lo que hay en stock
    setCantidad((anterior) => Math.min(producto.stock, anterior + 1))
  }

  function agregar() {
    try {
      agregarAlCarrito(producto, cantidad)
      setMensaje(`${cantidad} x ${producto.nombre} añadido al carrito`)
    } catch {
      setMensaje('No fue posible guardar el carrito')
    }
  }

  // mientras se espera la respuesta del backend
  if (loading) {
    return (
      <main className="container py-5 text-center">
        <p>Cargando producto...</p>
      </main>
    )
  }

  // si el id no existe (404) o falla la conexión, salta un aviso
  if (error || !producto) {
    return (
      <main className="container py-5 text-center">
        <h1>Producto no encontrado</h1>
        <p>El producto que buscas no existe.</p>
        <Link to="/catalogo" className="btn-marron">
          Volver al catálogo
        </Link>
      </main>
    )
  }

  // render
  return (
    <main className="container py-4">
      <Link to="/catalogo">← Volver al catálogo</Link>

      <div className="row mt-3">
        <div className="col-12 col-md-6 mb-3">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-12 col-md-6">
          <h1 className="fuente-artistica">{producto.nombre}</h1>
          <p>{producto.descripcion}</p>
          <PrecioProducto producto={producto} />
          <p className="text-muted">Stock disponible: {producto.stock}</p>

          <div className="d-flex align-items-center gap-2 mb-3">
            <button
              type="button"
              className="btn-cantidad"
              disabled={cantidad <= 1}
              onClick={restar}
            >
              -
            </button>
            <span>{cantidad}</span>
            <button
              type="button"
              className="btn-cantidad"
              disabled={cantidad >= producto.stock}
              onClick={sumar}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="btn-marron"
            onClick={agregar}
            disabled={producto.stock === 0}
          >
            {producto.stock === 0 ? 'Sin stock' : 'Añadir al Carrito'}
          </button>

          {mensaje && (
            <p className="alert alert-success mt-3" role="status">
              {mensaje}
            </p>
          )}
        </div>
      </div>
    </main>
  )
}

export default DetalleProducto