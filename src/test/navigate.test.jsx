import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Home from '../pages/Home'
import ProductoDetalle from '../pages/ProductoDetalle'
import Productos from '../pages/Productos'

function renderConRutas(initialEntry) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Home render', () => {
  it('muestra el título y la etiqueta', () => {
    renderConRutas('/')

    expect(screen.getByText(/objetos simples/i)).toBeInTheDocument()
    expect(screen.getByText(/tienda ficticia/i)).toBeInTheDocument()
  })

  it('navega al catálogo cuando se pulsa el botón', async () => {
    renderConRutas('/')

    fireEvent.click(screen.getByRole('link', { name: /ver catálogo/i }))

    expect(await screen.findByText(/ocho objetos para vivir más liviano/i)).toBeInTheDocument()
  })
})

describe('Productos', () => {
  it('respeta la búsqueda inicial de la URL', () => {
    renderConRutas('/productos?q=lampara')

    expect(screen.getByText('Lámpara Nórdica')).toBeInTheDocument()
    expect(screen.queryByText('Aurora One')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('1 producto')
  })
})

describe('ProductoDetalle', () => {
  it('muestra su propia 404 cuando el id no existe', () => {
    renderConRutas('/productos/no-existe')

    expect(screen.getByText(/no encontramos ese producto/i)).toBeInTheDocument()
  })
})
