import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { useSesion } from '../hooks/useSesion'
import { API_URL } from '../data/api'
import { calcularPrecioFinal, eliminarProducto, guardarProducto } from '../data/productos'
import ProductoFormulario from '../components/ProductoFormulario'

const STOCK_CRITICO = 3

function AdminProductos() {
  // logica
  const { rol } = useSesion()
  const esAdmin = rol === 'ADMIN'

  // Al cambiar "version" cambia la URL, y useFetch vuelve a pedir la lista
  const [version, setVersion] = useState(0)
  const { data: productos, loading, error } = useFetch(`${API_URL}/productos?v=${version}`)
  const { data: categorias } = useFetch(`${API_URL}/categorias`)

  const [seleccionado, setSeleccionado] = useState(null)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [productoEditado, setProductoEditado] = useState(null)
  const [aviso, setAviso] = useState(null)

  const lista = Array.isArray(productos) ? productos : []
  const listaCategorias = Array.isArray(categorias) ? categorias : []

  function abrirNuevo() {
    setProductoEditado(null)
    setMostrarFormulario(true)
    setAviso(null)
  }

  function abrirEditar(producto) {
    setProductoEditado(producto)
    setMostrarFormulario(true)
    setSeleccionado(null)
    setAviso(null)
  }

  function cerrarFormulario() {
    setMostrarFormulario(false)
    setProductoEditado(null)
  }

  async function guardar(producto) {
    try {
      await guardarProducto(producto)
      setAviso({ tipo: 'success', texto: producto.id ? 'Producto actualizado.' : 'Producto creado.' })
      cerrarFormulario()
      setVersion((anterior) => anterior + 1)
    } catch (err) {
      setAviso({ tipo: 'danger', texto: err.message })
    }
  }

  async function eliminar(producto) {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return
    try {
      await eliminarProducto(producto.id)
      setAviso({ tipo: 'success', texto: 'Producto eliminado.' })
      setSeleccionado(null)
      setVersion((anterior) => anterior + 1)
    } catch (err) {
      // Ej: "No se puede eliminar: el producto ya tiene ventas registradas"
      setAviso({ tipo: 'danger', texto: err.message })
    }
  }

  if (loading) return <p>Cargando productos...</p>
  if (error) return <p className="alert alert-danger">No fue posible cargar los productos.</p>

  // render
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Productos</h1>
        {esAdmin && !mostrarFormulario && (
          <button type="button" className="btn btn-success" onClick={abrirNuevo}>
            + Nuevo producto
          </button>
        )}
      </div>

      {!esAdmin && <p className="text-muted">Vista de solo lectura.</p>}
      {aviso && <div className={`alert alert-${aviso.tipo}`}>{aviso.texto}</div>}

      {/* Formulario: solo el administrador */}
      {esAdmin && mostrarFormulario && (
        <ProductoFormulario
          key={productoEditado ? productoEditado.id : 'nuevo'}
          producto={productoEditado}
          categorias={listaCategorias}
          onGuardar={guardar}
          onCancelar={cerrarFormulario}
        />
      )}

      {/* Detalle del producto seleccionado */}
      {seleccionado && (
        <div className="card p-3 mb-4">
          <div className="d-flex justify-content-between">
            <h2 className="h5">Detalle: {seleccionado.nombre}</h2>
            <button
              type="button"
              className="btn-close"
              aria-label="Cerrar detalle"
              onClick={() => setSeleccionado(null)}
            />
          </div>
          <div className="row">
            <div className="col-12 col-md-3">
              <img src={seleccionado.imagen} alt={seleccionado.nombre} className="img-fluid rounded" />
            </div>
            <div className="col-12 col-md-9">
              <p className="mb-1">{seleccionado.descripcion}</p>
              <p className="mb-1">Categoría: {seleccionado.categoria.nombre}</p>
              <p className="mb-1">
                Precio: ${seleccionado.precio.toLocaleString('es-CL')} · Descuento: {seleccionado.descuento}%
                · Precio final: ${calcularPrecioFinal(seleccionado).toLocaleString('es-CL')}
              </p>
              <p className="mb-1">
                Forma: {seleccionado.forma} · Tamaño: {seleccionado.tamano} · Dieta: {seleccionado.dieta}
              </p>
              <p className="mb-0">Stock: {seleccionado.stock}</p>
            </div>
          </div>
        </div>
      )}

      <div className="table-responsive">
        <table className="table table-hover align-middle bg-white">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Desc.</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((producto) => (
              <tr key={producto.id}>
                <td>
                  <img
                    src={producto.imagen} alt=""
                    className="rounded"
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                  />
                </td>
                <td>{producto.nombre}</td>
                <td>{producto.categoria.nombre}</td>
                <td>${producto.precio.toLocaleString('es-CL')}</td>
                <td>{producto.descuento}%</td>
                <td>
                  {producto.stock <= STOCK_CRITICO ? (
                    <span className="badge bg-danger">{producto.stock}</span>
                  ) : (
                    producto.stock
                  )}
                </td>
                <td>
                  <div className="d-flex gap-1">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setSeleccionado(producto)}
                    >
                      Ver
                    </button>
                    {esAdmin && (
                      <>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => abrirEditar(producto)}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => eliminar(producto)}
                        >
                          Eliminar
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminProductos