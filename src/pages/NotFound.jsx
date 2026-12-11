import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="vacio">
      <p className="etiqueta">Error 404</p>
      <h1>Esta página no existe</h1>
      <p>
        La ruta que buscás no está en el mapa. Podés volver al inicio o mirar el catálogo
        completo.
      </p>
      <div className="hero-acciones">
        <Link className="boton" to="/">
          Ir al inicio
        </Link>
        <Link className="boton-secundario" to="/productos">
          Ver catálogo
        </Link>
      </div>
    </section>
  )
}
