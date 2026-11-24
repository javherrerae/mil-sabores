import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { revisarSesion } from './lib/auth'

import AdminLayout from './components/AdminLayout'
import RutaProtegida from './components/RutaProtegida'
import AdminDashboard from './Pages/AdminDashboard'
import AdminSeccion from './Pages/AdminSeccion'

import Header from './components/header'
import Navegacion from './components/navegacion'
import Footer from './components/footer'

import Home from './Pages/Home'
import Catalogo from './Pages/Catalogo'
import Tabla_porciones from './Pages/Tabla_porciones'
import Quienes_somos from './Pages/Quienes_somos'
import Contacto from './Pages/Contacto'
import Blog from './Pages/Blog'
import Faq from './Pages/Faq'
import Perfil from './Pages/Perfil'
import Carrito from './Pages/Carrito'
import Login from './Pages/Login'
import Registro from './Pages/Registro'
import RecuperarPassword from './Pages/RecuperarPassword'
import DetalleProducto from './Pages/DetalleProducto'
import Checkout from './Pages/Checkout'
import CompraExitosa from './Pages/CompraExitosa'
import CompraFallida from './Pages/CompraFallida'
import MisPedidos from './Pages/MisPedidos'

function App() {
  const { pathname } = useLocation()
  const enAdmin = pathname.toLowerCase().startsWith('/admin')

  // Cada minuto: si el token venció se cierra la sesión;
  // si está por vencer, se renueva
  useEffect(() => {
    revisarSesion()
    const intervalo = setInterval(revisarSesion, 60000)
    return () => clearInterval(intervalo)
  }, [])

  return (
    <>
      {!enAdmin && <Header />}
      {!enAdmin && <Navegacion />}
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/tabla_porciones" element={<Tabla_porciones />} />
        <Route path="/Quienes-somos" element={<Quienes_somos />} />
        <Route path="/Contacto" element={<Contacto />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Faq" element={<Faq />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/recuperar-password" element={<RecuperarPassword />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/compra-fallida" element={<CompraFallida />} />

        {/* Rutas para cualquier usuario con sesión */}
        <Route path="/Perfil" element={<RutaProtegida><Perfil /></RutaProtegida>} />
        <Route path="/checkout" element={<RutaProtegida><Checkout /></RutaProtegida>} />
        <Route path="/compra-exitosa/:id" element={<RutaProtegida><CompraExitosa /></RutaProtegida>} />
        <Route path="/mis-pedidos" element={<RutaProtegida><MisPedidos /></RutaProtegida>} />
        <Route path="/pedido/:id" element={<RutaProtegida><CompraExitosa /></RutaProtegida>} />

        {/* Panel: solo ADMIN y VENDEDOR */}
        <Route path="/admin" element={
          <RutaProtegida roles={['ADMIN']}>
            <AdminLayout><AdminDashboard /></AdminLayout>
          </RutaProtegida>
        } />
        <Route path="/admin/:seccion" element={
          <RutaProtegida roles={['ADMIN', 'VENDEDOR']}>
            <AdminLayout><AdminSeccion /></AdminLayout>
          </RutaProtegida>
        } />

        <Route path="*" element={
          <main className="container py-5 text-center">
            <h1>Página no encontrada</h1>
            <p>La página solicitada no existe.</p>
          </main>
        } />
      </Routes>
      {!enAdmin && <Footer />}
    </>
  )
}

export default App