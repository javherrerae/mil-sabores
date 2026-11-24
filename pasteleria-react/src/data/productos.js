import { API_URL } from './api'
import { fetchConToken, leerError } from '../lib/auth'

// CREATE / UPDATE: si el producto trae id se actualiza (PUT); si no, se crea (POST)
export async function guardarProducto(producto) {
  const url = producto.id
    ? `${API_URL}/productos/${producto.id}`
    : `${API_URL}/productos`

  const respuesta = await fetchConToken(url, {
    method: producto.id ? 'PUT' : 'POST',
    body: JSON.stringify(producto)
  })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible guardar el producto.'))
  }
  return respuesta.json()
}

// DELETE
export async function eliminarProducto(id) {
  const respuesta = await fetchConToken(`${API_URL}/productos/${id}`, { method: 'DELETE' })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible eliminar el producto.'))
  }
}

export function calcularPrecioFinal(producto) {
  const descuento = producto.descuento || 0
  return Math.round(producto.precio * (1 - descuento / 100))
}