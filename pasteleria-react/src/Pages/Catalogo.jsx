import { useState } from 'react'
import ProductoCard from '../components/ProductoCard'
import FiltrosCatalogo from '../components/FiltrosCatalogo'
import { useSearchParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { API_URL } from '../data/api'
import { agregarAlCarrito } from '../data/carrito'

import '../css/estilos.css'
import '../css/bootstrap.min.css'

const filtrosIniciales = {
  forma: [],
  tamano: [],
  dieta: [],
  categoria: []
}

function Catalogo() {
  // Datos que vienen del backend
  const { data: productos, loading, error } = useFetch(`${API_URL}/productos`)
  const { data: listaCategorias } = useFetch(`${API_URL}/categorias`)

  const [filtros, setFiltros] = useState(filtrosIniciales)
  const [mensaje, setMensaje] = useState('')
  const [searchParams] = useSearchParams()
  const [soloOfertas, setSoloOfertas] = useState(false)

  // Mientras llegan los datos (o si algo falla) se trabaja con listas vacías
  const listaProductos = Array.isArray(productos) ? productos : []
  const categorias = Array.isArray(listaCategorias)
    ? listaCategorias.map((categoria) => categoria.nombre)
    : []

  const busqueda = (searchParams.get('q') || '')
    .trim()
    .toLocaleLowerCase('es')

  // Seleccionar o desmarcar filtros
  function cambiarFiltro(campo, valor) {
    setFiltros((anteriores) => {
      const seleccionados = anteriores[campo]

      const nuevos = seleccionados.includes(valor)
        ? seleccionados.filter((item) => item !== valor)
        : [...seleccionados, valor]

      return {
        ...anteriores,
        [campo]: nuevos
      }
    })
  }

  // Limpiar todos los filtros
  function limpiarFiltros() {
    setFiltros(filtrosIniciales)
    setSoloOfertas(false)
  }

  // Filtrar productos según la selección
  const productosFiltrados = listaProductos.filter((producto) => {
    // Comprobar coincidencia con el texto buscado
    const textoProducto = (
      producto.nombre + ' ' + producto.descripcion
    ).toLocaleLowerCase('es')

    const cumpleBusqueda = textoProducto.includes(busqueda)

    // Comprobar filtros seleccionados
    const cumpleFiltros = Object.keys(filtros).every((campo) => {
      // La categoría llega como objeto { id, nombre }: se compara su nombre
      const valor = campo === 'categoria'
        ? producto.categoria.nombre
        : producto[campo]

      return filtros[campo].length === 0 || filtros[campo].includes(valor)
    })

    const cumpleOferta = !soloOfertas || producto.descuento > 0

    return cumpleBusqueda && cumpleFiltros && cumpleOferta
  })

  // Agregar el producto al carrito y mostrar un mensaje
  function manejarAgregar(producto) {
    try {
      agregarAlCarrito(producto)
      setMensaje(`${producto.nombre} añadido al carrito`)
    } catch {
      setMensaje('No fue posible guardar el carrito')
    }
  }

  // Mientras se espera la respuesta del backend
  if (loading) {
    return (
      <main className="container py-5 text-center">
        <p>Cargando productos...</p>
      </main>
    )
  }

  // Si el backend no responde
  if (error) {
    return (
      <main className="container py-5 text-center">
        <p className="alert alert-danger">
          No se pudo conectar con el servidor. Intenta más tarde.
        </p>
      </main>
    )
  }

  return (
    <main className="layout-catalogo container-fluid px-0">
      <FiltrosCatalogo
        filtros={filtros}
        onCambiar={cambiarFiltro}
        onLimpiar={limpiarFiltros}
        categorias={categorias}
        soloOfertas={soloOfertas}
        onSoloOfertas={setSoloOfertas}
      />

      <section className="vista-productos">
        <h2 className="titulo-catalogo">
          Nuestro Catálogo
        </h2>

        <p className="text-center">
          Mostrando {productosFiltrados.length} productos
        </p>

        {mensaje && (
          <p className="alert alert-success" role="status">
            {mensaje}
          </p>
        )}

        <div className="grilla-productos">
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map((producto) => (
              <ProductoCard
                key={producto.id}
                producto={producto}
                onAgregar={manejarAgregar}
              />
            ))
          ) : (
            <p>No hay productos con esos filtros.</p>
          )}
        </div>
      </section>
    </main>
  )
}

export default Catalogo