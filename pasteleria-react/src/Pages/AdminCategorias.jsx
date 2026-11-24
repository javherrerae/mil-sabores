import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'
import { eliminarCategoria, guardarCategoria } from '../data/categorias'

function AdminCategorias() {
  // logica
  const [version, setVersion] = useState(0)
  const { data: categorias, loading, error } = useFetch(`${API_URL}/categorias?v=${version}`)
  const { data: productos } = useFetch(`${API_URL}/productos?v=${version}`)

  const [nombre, setNombre] = useState('')
  const [editando, setEditando] = useState(null) // null = crear; una categoría = editarla
  const [errorCampo, setErrorCampo] = useState('')
  const [aviso, setAviso] = useState(null)

  const lista = Array.isArray(categorias) ? categorias : []
  const listaProductos = Array.isArray(productos) ? productos : []

  // Cuántos productos tiene cada categoría (explica por qué algunas no se pueden borrar)
  function contarProductos(idCategoria) {
    return listaProductos.filter((producto) => producto.categoria.id === idCategoria).length
  }

  function empezarEdicion(categoria) {
    setEditando(categoria)
    setNombre(categoria.nombre)
    setErrorCampo('')
    setAviso(null)
  }

  function cancelar() {
    setEditando(null)
    setNombre('')
    setErrorCampo('')
  }

  async function guardar(evento) {
    evento.preventDefault()
    if (nombre.trim().length < 3) {
      setErrorCampo('El nombre debe tener al menos 3 caracteres')
      return
    }
    try {
      await guardarCategoria({ id: editando?.id, nombre: nombre.trim() })
      setAviso({ tipo: 'success', texto: editando ? 'Categoría actualizada.' : 'Categoría creada.' })
      cancelar()
      setVersion((anterior) => anterior + 1)
    } catch (err) {
      // Ej: "Ya existe una categoría con ese nombre"
      setAviso({ tipo: 'danger', texto: err.message })
    }
  }

  async function eliminar(categoria) {
    if (!window.confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) return
    try {
      await eliminarCategoria(categoria.id)
      setAviso({ tipo: 'success', texto: 'Categoría eliminada.' })
      setVersion((anterior) => anterior + 1)
    } catch (err) {
      // Ej: "No se puede eliminar: la categoría tiene productos asociados"
      setAviso({ tipo: 'danger', texto: err.message })
    }
  }

  if (loading) return <p>Cargando categorías...</p>
  if (error) return <p className="alert alert-danger">No fue posible cargar las categorías.</p>

  // render
  return (
    <div>
      <h1 className="h3 mb-3">Categorías</h1>
      {aviso && <div className={`alert alert-${aviso.tipo}`}>{aviso.texto}</div>}

      <form className="card p-3 mb-4" onSubmit={guardar} noValidate>
        <h2 className="h6">{editando ? `Editar: ${editando.nombre}` : 'Nueva categoría'}</h2>
        <div className="d-flex gap-2 align-items-start">
          <div className="flex-grow-1">
            <input
              className="form-control"
              placeholder="Nombre de la categoría"
              aria-label="Nombre de la categoría"
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value)
                setErrorCampo('')
              }}
            />
            {errorCampo && <p className="text-danger small mb-0">{errorCampo}</p>}
          </div>
          <button type="submit" className="btn btn-success">Guardar</button>
          {editando && (
            <button type="button" className="btn btn-outline-secondary" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-hover align-middle bg-white">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Productos</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((categoria) => (
              <tr key={categoria.id}>
                <td>{categoria.id}</td>
                <td>{categoria.nombre}</td>
                <td>{contarProductos(categoria.id)}</td>
                <td>
                  <div className="d-flex gap-1">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => empezarEdicion(categoria)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => eliminar(categoria)}
                    >
                      Eliminar
                    </button>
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

export default AdminCategorias