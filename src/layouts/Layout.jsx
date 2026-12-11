import { Outlet } from 'react-router-dom'
import Navbar from '../componentes/Navbar'

export default function Layout() {
  return (
    <div className="pagina">
      <a className="saltar-contenido" href="#contenido">
        Saltar al contenido
      </a>

      <header className="encabezado">
        <div className="marca">
          <span className="marca-punto" aria-hidden="true" />
          <span className="marca-nombre">Nido</span>
          <span className="marca-etiqueta">tienda demo</span>
        </div>
        <Navbar />
      </header>

      <main id="contenido" className="contenido" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="pie">
        <p>Nido es una tienda ficticia para practicar React Router. Los productos y precios son inventados.</p>
        <p>
          <a href="https://github.com/carlos1290/react-router-tienda">Código en GitHub</a>
        </p>
      </footer>
    </div>
  )
}
