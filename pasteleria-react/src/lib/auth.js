import { API_URL } from '../data/api'

const SESION_KEY = 'milSaboresSesion'
const EVENTO_SESION = 'mil-sabores-sesion'

// ---------- Guardar, leer y cerrar la sesión ----------

function guardarSesion(token, usuario) {
  localStorage.setItem(SESION_KEY, JSON.stringify({ token, usuario }))
  window.dispatchEvent(new Event(EVENTO_SESION))
}

export function cerrarSesion() {
  localStorage.removeItem(SESION_KEY)
  window.dispatchEvent(new Event(EVENTO_SESION))
}

// Lee la fecha de expiración (exp) que viene dentro del token
function obtenerExpiracion(token) {
  try {
    const parteDatos = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const datos = JSON.parse(atob(parteDatos))
    return datos.exp * 1000 // exp viene en segundos
  } catch {
    return 0
  }
}

export function obtenerSesion() {
  try {
    const sesion = JSON.parse(localStorage.getItem(SESION_KEY) || 'null')
    if (!sesion || !sesion.token) return null

    // Si el token ya venció, la sesión deja de ser válida
    if (obtenerExpiracion(sesion.token) < Date.now()) {
      localStorage.removeItem(SESION_KEY)
      return null
    }
    return sesion
  } catch {
    return null
  }
}

export function obtenerToken() {
  return obtenerSesion()?.token ?? null
}

export function obtenerPerfil() {
  return obtenerSesion()?.usuario ?? null
}

export function obtenerRol() {
  return obtenerPerfil()?.rol ?? null
}

export function esAdmin() {
  return obtenerRol() === 'ADMIN'
}

export function puedeVerPanel() {
  const rol = obtenerRol()
  return rol === 'ADMIN' || rol === 'VENDEDOR'
}

// ---------- Peticiones al backend ----------

// fetch que agrega el token automáticamente
export async function fetchConToken(url, opciones = {}) {
  const encabezados = { 'Content-Type': 'application/json' }
  const token = obtenerToken()
  if (token) {
    encabezados.Authorization = `Bearer ${token}`
  }

  const respuesta = await fetch(url, { ...opciones, headers: encabezados })

  // 401 = token vencido o alterado: se cierra la sesión
  if (respuesta.status === 401) {
    cerrarSesion()
  }
  return respuesta
}

// Obtiene el mensaje de error que envía el backend: { error, campos }
export async function leerError(respuesta, mensajePorDefecto) {
  try {
    const datos = await respuesta.json()
    if (datos.campos) return Object.values(datos.campos).join('. ')
    return datos.error || mensajePorDefecto
  } catch {
    return mensajePorDefecto
  }
}

// ---------- Login, registro y perfil ----------

export async function iniciarSesion(email, password) {
  const respuesta = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })

  if (!respuesta.ok) return false

  const datos = await respuesta.json()
  guardarSesion(datos.token, datos.usuario)
  return true
}

export async function registrarUsuario({ nombre, email, fechaNac, password, codigoPromo }) {
  const respuesta = await fetch(`${API_URL}/auth/registro`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, email, password, fechaNacimiento: fechaNac, codigoPromo })
  })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible registrar la cuenta.'))
  }

  const usuario = await respuesta.json()
  return usuario.beneficios
}

export async function actualizarPerfil(datos) {
  const respuesta = await fetchConToken(`${API_URL}/usuarios/perfil`, {
    method: 'PUT',
    body: JSON.stringify(datos)
  })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible actualizar el perfil.'))
  }

  // El backend devuelve un token nuevo (por si cambió el correo)
  const resultado = await respuesta.json()
  guardarSesion(resultado.token, resultado.usuario)
  return resultado.usuario
}

// ---------- Renovación del token ----------

export async function renovarToken() {
  const respuesta = await fetchConToken(`${API_URL}/auth/refresh`, { method: 'POST' })
  if (!respuesta.ok) return

  const datos = await respuesta.json()
  guardarSesion(datos.token, obtenerPerfil())
}

// Se ejecuta cada minuto desde App.jsx
export function revisarSesion() {
  if (!localStorage.getItem(SESION_KEY)) return

  const sesion = obtenerSesion()

  // El token venció: se avisa a toda la aplicación
  if (!sesion) {
    cerrarSesion()
    return
  }

  // Quedan menos de 5 minutos: se renueva
  const restante = obtenerExpiracion(sesion.token) - Date.now()
  if (restante < 5 * 60 * 1000) {
    renovarToken().catch(() => {})
  }
}