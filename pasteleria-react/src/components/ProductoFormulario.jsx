import { useState } from 'react'

const FORMAS = [
  { valor: 'circular', texto: 'Circular' },
  { valor: 'cuadrada', texto: 'Cuadrada' }
]
const TAMANOS = [
  { valor: 'pequeno', texto: 'Pequeño' },
  { valor: 'mediano', texto: 'Mediano' },
  { valor: 'grande', texto: 'Grande' }
]
const DIETAS = [
  { valor: 'tradicional', texto: 'Tradicional' },
  { valor: 'sin-azucar', texto: 'Sin azúcar' },
  { valor: 'sin-gluten', texto: 'Sin gluten' },
  { valor: 'veganas', texto: 'Vegana' }
]

const vacio = {
  nombre: '', descripcion: '', precio: '', descuento: '0', stock: '0',
  imagen: '', forma: 'circular', tamano: 'mediano', dieta: 'tradicional', idCategoria: ''
}

// Convierte un producto del backend a los valores del formulario
function aFormulario(producto) {
  if (!producto) return vacio
  return {
    nombre: producto.nombre,
    descripcion: producto.descripcion || '',
    precio: String(producto.precio),
    descuento: String(producto.descuento),
    stock: String(producto.stock),
    imagen: producto.imagen || '',
    forma: producto.forma,
    tamano: producto.tamano,
    dieta: producto.dieta,
    idCategoria: String(producto.categoria.id)
  }
}

function ProductoFormulario({ producto, categorias, onGuardar, onCancelar }) {
  // logica
  const [formData, setFormData] = useState(() => aFormulario(producto))
  const [errores, setErrores] = useState({})

  const opcionesCategoria = categorias.map((categoria) => ({
    valor: String(categoria.id),
    texto: categoria.nombre
  }))

  function handleChange(e) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  function validarFormulario() {
    const nuevosErrores = {}
    const precio = parseInt(formData.precio)
    const descuento = parseInt(formData.descuento)
    const stock = parseInt(formData.stock)

    if (!formData.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio'
    if (isNaN(precio) || precio <= 0) nuevosErrores.precio = 'El precio debe ser mayor a 0'
    if (isNaN(descuento) || descuento < 0 || descuento > 100) nuevosErrores.descuento = 'Debe estar entre 0 y 100'
    if (isNaN(stock) || stock < 0) nuevosErrores.stock = 'El stock no puede ser negativo'
    if (!formData.idCategoria) nuevosErrores.idCategoria = 'Selecciona una categoría'

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validarFormulario()) return

    // Se arma el objeto con el formato que espera el backend
    onGuardar({
      id: producto?.id,
      nombre: formData.nombre.trim(),
      descripcion: formData.descripcion.trim(),
      precio: parseInt(formData.precio),
      descuento: parseInt(formData.descuento),
      stock: parseInt(formData.stock),
      imagen: formData.imagen.trim(),
      forma: formData.forma,
      tamano: formData.tamano,
      dieta: formData.dieta,
      categoria: { id: parseInt(formData.idCategoria) }
    })
  }

  function dibujarCampo(name, label, type = 'text') {
    return (
      <div className="col-12 col-md-6 mb-3">
        <label htmlFor={`prod-${name}`} className="form-label">{label}</label>
        <input
          id={`prod-${name}`} name={name} type={type}
          className="form-control"
          value={formData[name]} onChange={handleChange}
        />
        {errores[name] && <p className="text-danger small mb-0">{errores[name]}</p>}
      </div>
    )
  }

  function dibujarSelect(name, label, opciones) {
    return (
      <div className="col-12 col-md-4 mb-3">
        <label htmlFor={`prod-${name}`} className="form-label">{label}</label>
        <select
          id={`prod-${name}`} name={name}
          className="form-select"
          value={formData[name]} onChange={handleChange}
        >
          {name === 'idCategoria' && <option value="">Selecciona...</option>}
          {opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>{opcion.texto}</option>
          ))}
        </select>
        {errores[name] && <p className="text-danger small mb-0">{errores[name]}</p>}
      </div>
    )
  }

  // render
  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit} noValidate>
      <h2 className="h5">{producto ? `Editar: ${producto.nombre}` : 'Nuevo producto'}</h2>
      <div className="row">
        {dibujarCampo('nombre', 'Nombre')}
        {dibujarCampo('descripcion', 'Descripción')}
        {dibujarCampo('precio', 'Precio', 'number')}
        {dibujarCampo('descuento', 'Descuento (%)', 'number')}
        {dibujarCampo('stock', 'Stock', 'number')}
        {dibujarCampo('imagen', 'Imagen (ej: /img/tortas/tortap7.jpg)')}
        {dibujarSelect('idCategoria', 'Categoría', opcionesCategoria)}
        {dibujarSelect('forma', 'Forma', FORMAS)}
        {dibujarSelect('tamano', 'Tamaño', TAMANOS)}
        {dibujarSelect('dieta', 'Dieta', DIETAS)}
      </div>
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-success">Guardar</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default ProductoFormulario