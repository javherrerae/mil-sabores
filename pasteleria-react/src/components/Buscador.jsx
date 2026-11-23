
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function FormularioBusqueda({ valorInicial }) {
  const [busqueda, setBusqueda] = useState(valorInicial)
  const navigate = useNavigate()

  function buscarProducto(evento) {
    evento.preventDefault()

    const texto = busqueda.trim()

    if (texto) {
      navigate(`/catalogo?q=${encodeURIComponent(texto)}`)
    } else {
      navigate('/catalogo')
    }
  }

  return (
    <form
      className="caja-buscador"
      role="search"
      onSubmit={buscarProducto}
    >
      <input
        type="search"
        placeholder="Buscar productos..."
        aria-label="Buscar productos"
        className="input-buscador"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
      />

      <button
        type="submit"
        aria-label="Buscar"
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        <img
          src="/img/icono-buscar.png"
          alt=""
          className="icono-lupa"
        />
      </button>
    </form>
  )
}

function Buscador() {
  const location = useLocation()

  const parametros = new URLSearchParams(location.search)

  const valorInicial =
    location.pathname.toLowerCase() === '/catalogo'
      ? parametros.get('q') || ''
      : ''

  return (
    <FormularioBusqueda
      key={location.pathname + location.search}
      valorInicial={valorInicial}
    />
  )
}

export default Buscador
