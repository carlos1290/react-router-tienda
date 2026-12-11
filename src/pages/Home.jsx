import { Link } from 'react-router-dom'
import { productos } from '../data/productos'
import ProductoCard from '../componentes/ProductoCard'

const destacados = productos.filter((producto) => producto.destacado)

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <p className="etiqueta">Tienda ficticia · demo de rutas</p>
          <h1>Objetos simples para una vida más liviana</h1>
          <p className="hero-bajada">
            Un catálogo chico y curado. Este sitio existe para mostrar cómo se arma una
            navegación real con React Router: rutas anidadas, detalle por ID, filtros en la
            URL y una página 404 que no deja al usuario en un callejón sin salida.
          </p>
          <div className="hero-acciones">
            <Link className="boton" to="/productos">
              Ver catálogo
            </Link>
            <Link className="boton-secundario" to="/sobrenosotros">
              Cómo está hecho
            </Link>
          </div>
        </div>
        <div className="hero-figura" aria-hidden="true">
          <span className="hero-circulo hero-circulo-uno" />
          <span className="hero-circulo hero-circulo-dos" />
          <span className="hero-circulo hero-circulo-tres" />
        </div>
      </section>

      <section className="seccion">
        <div className="seccion-encabezado">
          <p className="etiqueta">Selección</p>
          <h2>Tres favoritos</h2>
          <p>Los que más salen en las fotos y los que menos se quedan en el depósito.</p>
        </div>
        <div className="grilla">
          {destacados.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      </section>

      <section className="seccion seccion-notas">
        <div className="nota">
          <span className="nota-numero">01</span>
          <h3>Rutas anidadas</h3>
          <p>
            El layout, el encabezado y el footer se comparten. Cada página se monta dentro
            del mismo `Outlet`, sin repetir estructura.
          </p>
        </div>
        <div className="nota">
          <span className="nota-numero">02</span>
          <h3>Estado en la URL</h3>
          <p>
            La búsqueda y la categoría se guardan en los query params. Podés copiar el
            enlace y el filtro viaja con vos.
          </p>
        </div>
        <div className="nota">
          <span className="nota-numero">03</span>
          <h3>Pruebas de navegación</h3>
          <p>
            Los tests montan un router en memoria y verifican el catálogo, el detalle y la
            404 como lo haría una persona.
          </p>
        </div>
      </section>
    </>
  )
}
