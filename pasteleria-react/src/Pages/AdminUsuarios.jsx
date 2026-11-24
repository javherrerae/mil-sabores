import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import { useSesion } from '../hooks/useSesion'
import { API_URL } from '../data/api'
import { crearUsuario, eliminarUsuario } from '../data/usuarios'
import UsuarioFormulario from '../components/UsuarioFormulario'

const COLOR_ROL = { ADMIN: 'bg-danger', VENDEDOR: 'bg-primary', CLIENTE: 'bg-secondary' }

function AdminUsuarios() {
  // logica
  const { usuario: yo } = useSesion()
  const [version, setVersion] = useState(0)
  const { data: usuarios, loading, error } = useFetch(`${API_URL}/usuarios?v=${version}`)

  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [aviso, setAviso] = useState(null)

  const lista = Array.isArray(usuarios) ? usuarios : []

  async function guardar(usuario) {
    try {
      await crearUsuario(usuario)
      setAviso({ tipo: 'success', texto: `Usuario ${usuario.email} creado.` })
      setMostrarFormulario(false)
      setVersion((anterior) => anterior + 1)
    } catch (err) {
      // Ej: "Este correo ya está registrado"
      setAviso({ tipo: 'danger', texto: err.message })
    }
  }

  async function eliminar(usuario) {
    if (!window.confirm(`¿Eliminar a ${usuario.nombre}?`)) return
    try {
      await eliminarUsuario(usuario.id)
      setAviso({ tipo: 'success', texto: 'Usuario eliminado.' })
      setVersion((anterior) => anterior + 1)
    } catch (err) {
      // Ej: "No se puede eliminar: el usuario tiene compras registradas"
      setAviso({ tipo: 'danger', texto: err.message })
    }
  }

  if (loading) return <p>Cargando usuarios...</p>
  if (error) return <p className="alert alert-danger">No fue posible cargar los usuarios.</p>

  // render
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Usuarios</h1>
        {!mostrarFormulario && (
          <button
            type="button"
            className="btn btn-success"
            onClick={() => {
              setMostrarFormulario(true)
              setAviso(null)
            }}
          >
            + Nuevo usuario
          </button>
        )}
      </div>

      {aviso && <div className={`alert alert-${aviso.tipo}`}>{aviso.texto}</div>}

      {mostrarFormulario && (
        <UsuarioFormulario
          onGuardar={guardar}
          onCancelar={() => setMostrarFormulario(false)}
        />
      )}

      <div className="table-responsive">
        <table className="table table-hover align-middle bg-white">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Nacimiento</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.nombre}</td>
                <td>{usuario.email}</td>
                <td>
                  <span className={`badge ${COLOR_ROL[usuario.rol]}`}>{usuario.rol}</span>
                </td>
                <td>
                  {new Date(`${usuario.fechaNacimiento}T12:00:00`).toLocaleDateString('es-CL')}
                </td>
                <td>
                  {/* El admin no puede eliminarse a sí mismo */}
                  {usuario.email === yo?.email ? (
                    <span className="text-muted small">Tu cuenta</span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => eliminar(usuario)}
                    >
                      Eliminar
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUsuarios