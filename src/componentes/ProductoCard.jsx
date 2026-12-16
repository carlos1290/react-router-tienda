import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { formatearPrecio } from '../data/productos'

export default function ProductoCard({ producto }) {
  return (
    <article className="tarjeta">
      <Link
        className="tarjeta-enlace"
        to={`/productos/${producto.id}`}
        aria-label={`Ver detalle de ${producto.nombre}`}
      >
        <div className="tarjeta-figura">
          <img src={producto.imagen} alt={`Ilustración de ${producto.nombre}`} loading="lazy" />
        </div>
        <div className="tarjeta-cuerpo">
          <p className="tarjeta-categoria">{producto.categoria}</p>
          <h3>{producto.nombre}</h3>
          <p className="tarjeta-resumen">{producto.resumen}</p>
          <p className="tarjeta-precio">{formatearPrecio(producto.precio)}</p>
        </div>
      </Link>
    </article>
  )
}

ProductoCard.propTypes = {
  producto: PropTypes.shape({
    id: PropTypes.string.isRequired,
    nombre: PropTypes.string.isRequired,
    categoria: PropTypes.string.isRequired,
    resumen: PropTypes.string.isRequired,
    precio: PropTypes.number.isRequired,
    imagen: PropTypes.string.isRequired,
  }).isRequired,
}
