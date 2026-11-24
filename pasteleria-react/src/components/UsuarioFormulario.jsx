import { useState } from 'react'

const ROLES = [
  { valor: 'VENDEDOR', texto: 'Vendedor' },
  { valor: 'CLIENTE', texto: 'Cliente' },
  { valor: 'ADMIN', texto: 'Administrador' }
]

const vacio = { nombre: '', email: '', password: '', fechaNacimiento: '', rol: 'VENDEDOR' }

function UsuarioFormulario({ onGuardar, onCancelar }) {
  // logica
  const [formData, setFormData] = useState(vacio)
  const [errores, setErrores] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  function validarFormulario() {
    const nuevosErrores = {}
    const hoy = new Date()
    const fechaHoy = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`

    if (formData.nombre.trim().length < 3) nuevosErrores.nombre = 'Mínimo 3 caracteres'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) nuevosErrores.email = 'Correo no válido'
    if (formData.password.length < 8) nuevosErrores.password = 'Mínimo 8 caracteres'
    if (!formData.fechaNacimiento || formData.fechaNacimiento >= fechaHoy) {
      nuevosErrores.fechaNacimiento = 'Ingresa una fecha de nacimiento válida'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validarFormulario()) return
    onGuardar({
      nombre: formData.nombre.trim(),
      email: formData.email.trim(),
      password: formData.password,
      fechaNacimiento: formData.fechaNacimiento,
      rol: formData.rol
    })
  }

  function dibujarCampo(name, label, type = 'text') {
    return (
      <div className="col-12 col-md-6 mb-3">
        <label htmlFor={`usr-${name}`} className="form-label">{label}</label>
        <input
          id={`usr-${name}`} name={name} type={type}
          className="form-control"
          value={formData[name]} onChange={handleChange}
          autoComplete={name === 'password' ? 'new-password' : undefined}
        />
        {errores[name] && <p className="text-danger small mb-0">{errores[name]}</p>}
      </div>
    )
  }

  // render
  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit} noValidate>
      <h2 className="h5">Nuevo usuario</h2>
      <div className="row">
        {dibujarCampo('nombre', 'Nombre completo')}
        {dibujarCampo('email', 'Correo electrónico', 'email')}
        {dibujarCampo('password', 'Contraseña', 'password')}
        {dibujarCampo('fechaNacimiento', 'Fecha de nacimiento', 'date')}
        <div className="col-12 col-md-6 mb-3">
          <label htmlFor="usr-rol" className="form-label">Rol</label>
          <select
            id="usr-rol" name="rol" className="form-select"
            value={formData.rol} onChange={handleChange}
          >
            {ROLES.map((rol) => (
              <option key={rol.valor} value={rol.valor}>{rol.texto}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-success">Crear usuario</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default UsuarioFormulario