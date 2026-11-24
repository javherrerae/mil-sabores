import { API_URL } from './api'
import { fetchConToken, leerError } from '../lib/auth'

// CREATE: el admin crea usuarios con cualquier rol
export async function crearUsuario(usuario) {
  const respuesta = await fetchConToken(`${API_URL}/usuarios`, {
    method: 'POST',
    body: JSON.stringify(usuario)
  })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible crear el usuario.'))
  }
  return respuesta.json()
}

// DELETE
export async function eliminarUsuario(id) {
  const respuesta = await fetchConToken(`${API_URL}/usuarios/${id}`, { method: 'DELETE' })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible eliminar el usuario.'))
  }
}