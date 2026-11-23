
import { describe, it, expect } from 'vitest'

describe('Almacenamiento Mil Sabores', () => {
  it('debe guardar y recuperar datos', () => {
    const clave = 'pruebaMilSaboresVitest'

    localStorage.setItem(clave, 'funciona')

    expect(localStorage.getItem(clave))
      .toBe('funciona')

    localStorage.removeItem(clave)
  })
})
