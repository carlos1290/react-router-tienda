import Layout from './layouts/Layout'
import Home from './pages/Home'
import Productos from './pages/Productos'
import ProductoDetalle from './pages/ProductoDetalle'
import Sobrenosotros from './pages/Sobrenosotros'
import NotFound from './pages/NotFound'

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'productos', element: <Productos /> },
      { path: 'productos/:id', element: <ProductoDetalle /> },
      { path: 'sobrenosotros', element: <Sobrenosotros /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
