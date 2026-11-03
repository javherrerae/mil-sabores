import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Login from '../Pages/Login'
import { registrarUsuario } from '../lib/authDemo'

describe('Login', () => {
  function dibujar() {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    )
  }

  it('actualiza el valor del campo cuando el usuario escribe', () => {
    dibujar()
    const campo = screen.getByLabelText('Correo electrónico')

    fireEvent.change(campo, { target: { value: 'ana@correo.cl' } })

    expect(campo.value).toBe('ana@correo.cl')
  })

  it('muestra un error solo después de enviar el formulario incompleto', () => {
    dibujar()
    expect(screen.queryByRole('alert')).toBeNull()

    fireEvent.submit(screen.getByText('Ingresar').closest('form'))

    expect(screen.getByRole('alert').textContent).toBe(
      'Ingresa un correo válido y tu contraseña.'
    )
  })
    function dibujarConRutas() {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/Perfil" element={<p>Página de perfil</p>} />
        </Routes>
      </MemoryRouter>
    )
  }

  function llenarYEnviar(correo, clave) {
    fireEvent.change(screen.getByLabelText('Correo electrónico'), { target: { value: correo } })
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: clave } })
    fireEvent.submit(screen.getByText('Ingresar').closest('form'))
  }

  it('muestra error si el correo o la contraseña no coinciden con ninguna cuenta', async () => {
    localStorage.clear()
    dibujarConRutas()

    llenarYEnviar('ana@correo.cl', 'clave123')

    const mensaje = await screen.findByRole('alert')
    expect(mensaje.textContent).toBe('Correo o contraseña incorrectos.')
  })

  it('con datos correctos inicia sesión y navega al perfil', async () => {
    localStorage.clear()
    await registrarUsuario({
      nombre: 'Ana',
      email: 'ana@correo.cl',
      fechaNac: '2000-01-01',
      password: 'clave123',
      codigoPromo: ''
    })
    spyOn(window, 'dispatchEvent').and.callThrough()
    dibujarConRutas()

    llenarYEnviar('ana@correo.cl', 'clave123')

    expect(await screen.findByText('Página de perfil')).toBeTruthy()
    expect(window.dispatchEvent).toHaveBeenCalled()
  })
})