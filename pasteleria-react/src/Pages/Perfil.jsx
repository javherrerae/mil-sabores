import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { actualizarPerfil, cerrarSesion, obtenerPerfil } from '../lib/auth'
import '../css/estilos.css'

function Perfil() {
  const [usuario, setUsuario] = useState(obtenerPerfil)
  const [datos, setDatos] = useState(() => ({
    nombre: usuario?.nombre || '',
    email: usuario?.email || '',
    telefono: usuario?.telefono || ''
  }))
  const [aviso, setAviso] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const navigate = useNavigate()

  if (!usuario) return <Navigate to="/login" replace />

  function cambiar(evento) {
    const { name, value } = evento.target
    setDatos((previo) => ({ ...previo, [name]: value }))
    setAviso(null)
  }

  async function guardar(evento) {
    evento.preventDefault()
    const nombre = datos.nombre.trim()
    const email = datos.email.trim()
    const telefono = datos.telefono.trim()

    if (nombre.length < 3) {
      setAviso({ tipo: 'error', texto: 'El nombre debe tener al menos 3 caracteres.' })
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAviso({ tipo: 'error', texto: 'El correo no es válido.' })
      return
    }
    if (telefono && !/^\d{9}$/.test(telefono)) {
      setAviso({ tipo: 'error', texto: 'El teléfono debe contener 9 dígitos (sin +56).' })
      return
    }

    setGuardando(true)
    try {
      const actualizado = await actualizarPerfil({ nombre, email, telefono })
      setUsuario(actualizado)
      setAviso({ tipo: 'exito', texto: 'Datos actualizados correctamente.' })
    } catch (error) {
      setAviso({ tipo: 'error', texto: error.message })
    } finally {
      setGuardando(false)
    }
  }

  function salir() {
    cerrarSesion()
    navigate('/login', { replace: true })
  }

  return (
    <main className="contenedor-principal layout-cuenta">
      <div className="columna-sidebar">
        <h1 className="titulo-cuenta">Mi cuenta</h1>
        <aside className="sidebar-cuenta">
          <Link to="/Perfil" className="item-sidebar activo">Mis datos</Link>
          <Link to="/mis-pedidos" className="item-sidebar">Mis pedidos</Link> 
          <button type="button" className="item-sidebar" onClick={salir}>
            Cerrar sesión
          </button>
        </aside>
      </div>
      <div className="columna-contenido">
        <h2 className="titulo-cuenta">Información Personal</h2>
        <form className="form-perfil" onSubmit={guardar} noValidate>
          {[
            ['nombre', 'Nombre', 'text'],
            ['email', 'Correo electrónico', 'email'],
            ['telefono', 'Teléfono (9 dígitos)', 'tel']
          ].map(([name, label, type]) => (
            <div className="grupo-input-perfil" key={name}>
              <label htmlFor={`${name}Perfil`}>{label}</label>
              <input
                id={`${name}Perfil`} type={type} name={name}
                value={datos[name]} onChange={cambiar} required={name !== 'telefono'}
              />
            </div>
          ))}
          {aviso && <p className={`mensaje-${aviso.tipo}`} role="status">{aviso.texto}</p>}
          <div className="caja-boton-derecha">
            <button type="submit" className="btn-marron btn-guardar" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </form>

        <h2 className="titulo-cuenta mt-4">Mis beneficios</h2>
        {usuario.beneficios && usuario.beneficios.length > 0 ? (
          <ul>
            {usuario.beneficios.map((beneficio) => (
              <li key={beneficio}>{beneficio}</li>
            ))}
          </ul>
        ) : (
          <p className="nota-campo">No tienes beneficios activos.</p>
        )}
      </div>
    </main>
  )
}

export default Perfil