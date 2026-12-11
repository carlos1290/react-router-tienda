import { Link, useNavigate, useParams } from 'react-router-dom'
import { formatearPrecio, productos } from '../data/productos'

export default function ProductoDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const producto = productos.find((item) => item.id === id)

  if (!producto) {
    return (
      <section className="vacio">
        <p className="etiqueta">Producto 404</p>
        <h1>No encontramos ese producto</h1>
        <p>El enlace puede estar viejo o el producto ya no está en el catálogo.</p>
        <Link className="boton" to="/productos">
          Volver al catálogo
        </Link>
      </section>
    )
  }

  return (
    <article className="detalle">
      <nav className="migas" aria-label="Migas de pan">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link to="/productos">Catálogo</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{producto.nombre}</span>
      </nav>

      <div className="detalle-grilla">
        <div className="detalle-figura">
          <img src={producto.imagen} alt={`Ilustración de ${producto.nombre}`} />
        </div>

        <div className="detalle-texto">
          <p className="etiqueta">{producto.categoria}</p>
          <h1>{producto.nombre}</h1>
          <p className="detalle-precio">{formatearPrecio(producto.precio)}</p>
          <p>{producto.descripcion}</p>

          <ul className="detalle-lista">
            {producto.detalles.map((detalle) => (
              <li key={detalle}>{detalle}</li>
            ))}
          </ul>

          <div className="detalle-acciones">
            <Link className="boton" to="/productos">
              Seguir mirando
            </Link>
            <button className="boton-secundario" type="button" onClick={() => navigate(-1)}>
              Volver atrás
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
