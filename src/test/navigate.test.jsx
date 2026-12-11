import { render, screen, waitFor } from '@testing-library/react'
import { createMemoryHistory, createRouter } from 'react-router-dom'
import Home from '../pages/Home'

describe('Home render', () => {
  it('muestra el título y la etiqueta', () => {
    const history = createMemoryHistory('/')
    const router = createRouter({
      children: Home,
      history,
    })

    render(<router />)

    expect(screen.getByText(/objetos simples/i)).toBeInTheDocument()
    expect(screen.getByText(/tienda ficticia/i)).toBeInTheDocument()
  })

  it('navega al catálogo cuando se pulsa el botón', async () => {
    const history = createMemoryHistory('/')
    const router = createRouter({
      children: Home,
      history,
    })

    render(<router />)

    const boton = screen.getByRole('button', { name: /ver catálogo/i })
    await new Promise((r) => setTimeout(r, 100))
    boton.click()
    await waitFor(() => expect(history.location.pathname).toBe('/productos'))
  })
})
