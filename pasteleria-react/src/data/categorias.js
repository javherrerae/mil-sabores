import { API_URL } from './api'
import { fetchConToken, leerError } from '../lib/auth'

// CREATE / UPDATE: con id se actualiza (PUT); sin id se crea (POST)
export async function guardarCategoria(categoria) {
  const url = categoria.id
    ? `${API_URL}/categorias/${categoria.id}`
    : `${API_URL}/categorias`

  const respuesta = await fetchConToken(url, {
    method: categoria.id ? 'PUT' : 'POST',
    body: JSON.stringify(categoria)
  })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible guardar la categoría.'))
  }
  return respuesta.json()
}

// DELETE
export async function eliminarCategoria(id) {
  const respuesta = await fetchConToken(`${API_URL}/categorias/${id}`, { method: 'DELETE' })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible eliminar la categoría.'))
  }
}