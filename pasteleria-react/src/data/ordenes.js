import { API_URL } from './api'
import { fetchConToken, leerError } from '../lib/auth'

// Opciones de entrega que se muestran en el checkout.
// El costo real lo calcula el backend.
export const OPCIONES_ENVIO = [
  { valor: 'domicilio', texto: 'Despacho a domicilio', costo: 3990 },
  { valor: 'retiro', texto: 'Retiro en tienda', costo: 0 }
]

// CREATE: envía la compra al backend.
// Solo se mandan los datos que elige el cliente: precios, descuentos
// y totales los calcula el servidor.
export async function crearBoleta(datosEnvio, items) {
  const boleta = {
    ...datosEnvio,
    detalles: items.map((item) => ({
      producto: { id: item.id },
      cantidad: item.cantidad
    }))
  }

  const respuesta = await fetchConToken(`${API_URL}/boletas`, {
    method: 'POST',
    body: JSON.stringify(boleta)
  })

  if (!respuesta.ok) {
    throw new Error(await leerError(respuesta, 'No fue posible registrar la compra.'))
  }
  return respuesta.json()
}

// Convierte los detalles de una boleta al formato que usa ResumenPedido
export function detallesAItems(boleta) {
  return boleta.detalles.map((detalle) => ({
    id: detalle.id,
    nombre: detalle.producto.nombre,
    precio: detalle.precioUnitario,
    cantidad: detalle.cantidad
  }))
}