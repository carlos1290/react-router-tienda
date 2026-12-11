import { useSearchParams } from 'react-router-dom'
import { categorias, productos } from '../data/productos'
import ProductoCard from '../componentes/ProductoCard'

function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export default function Productos() {
  const [params, setParams] = useSearchParams()
  const categoria = params.get('categoria') ?? 'todas'
  const busqueda = params.get('q') ?? ''

  const visibles = productos.filter((producto) => {
    const coincideCategoria = categoria === 'todas' || producto.categoria === categoria
    const texto = normalizar(`${producto.nombre} ${producto.resumen}`)
    return coincideCategoria && texto.includes(normalizar(busqueda))
  })

  function actualizar(clave, valor) {
    const siguiente = new URLSearchParams(params)
    if (valor) {
      siguiente.set(clave, valor)
    } else {
      siguiente.delete(clave)
    }
    setParams(siguiente, { replace: true })
  }

  const hayFiltros = categoria !== 'todas' || busqueda !== ''

  return (
    <section className="seccion">
      <header className="seccion-encabezado">
        <p className="etiqueta">Catálogo</p>
        <h1>Ocho objetos para vivir más liviano</h1>
        <p>
          Filtrá por categoría o buscá por nombre. El estado del filtro vive en la URL, así
          que podés compartir el enlace con el filtro puesto.
        </p>
      </header>

      <form className="filtros" role="search" onSubmit={(evento) => evento.preventDefault()}>
        <div className="campo">
          <label htmlFor="busqueda">Buscar</label>
          <input
            id="busqueda"
            type="search"
            value={busqueda}
            onChange={(evento) => actualizar('q', evento.target.value)}
            placeholder="Parlante, lámpara, morral..."
          />
        </div>

        <div className="chips" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            className="chip"
            aria-pressed={categoria === 'todas'}
            onClick={() => actualizar('categoria', '')}
          >
            Todas
          </button>
          {categorias.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip"
              aria-pressed={categoria === item.id}
              onClick={() => actualizar('categoria', item.id)}
            >
              {item.nombre}
            </button>
          ))}
        </div>

        {hayFiltros && (
          <button
            type="button"
            className="boton-limpiar"
            onClick={() => setParams({}, { replace: true })}
          >
            Limpiar filtros
          </button>
        )}
      </form>

      <p className="resultado" role="status">
        {visibles.length} {visibles.length === 1 ? 'producto' : 'productos'}
      </p>

      {visibles.length > 0 ? (
        <div className="grilla">
          {visibles.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      ) : (
        <div className="vacio">
          <h2>No hay productos con esos filtros</h2>
          <p>Probá con otra categoría o limpiá la búsqueda.</p>
          <button
            type="button"
            className="boton"
            onClick={() => setParams({}, { replace: true })}
          >
            Ver todo el catálogo
          </button>
        </div>
      )}
    </section>
  )
}
