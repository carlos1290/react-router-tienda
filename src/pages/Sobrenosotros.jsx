import { Link } from 'react-router-dom'

const rutas = [
  { ruta: '/', queHace: 'Inicio con tres productos destacados.' },
  { ruta: '/productos', queHace: 'Catálogo completo con búsqueda y filtro por categoría.' },
  { ruta: '/productos/:id', queHace: 'Detalle de un producto; si el ID no existe, muestra un aviso.' },
  { ruta: '/sobrenosotros', queHace: 'Esta página: las decisiones detrás del demo.' },
  { ruta: '*', queHace: 'Cualquier otra ruta cae en una 404 con salidas.' },
]

export default function Sobrenosotros() {
  return (
    <section className="seccion prosa">
      <p className="etiqueta">Sobre el demo</p>
      <h1>Una tienda mínima para mostrar navegación real</h1>
      <p>
        Nido no vende nada. Es un proyecto de práctica para demostrar cómo se resuelven
        las cosas que aparecen cuando una aplicación deja de tener una sola pantalla:
        layout compartido, rutas con parámetros, filtros que sobreviven al refresh,
        estados vacíos y una 404 útil.
      </p>

      <h2>Qué rutas vas a encontrar</h2>
      <div className="tabla-envoltura">
        <table>
          <thead>
            <tr>
              <th scope="col">Ruta</th>
              <th scope="col">Qué resuelve</th>
            </tr>
          </thead>
          <tbody>
            {rutas.map((item) => (
              <tr key={item.ruta}>
                <td>
                  <code>{item.ruta}</code>
                </td>
                <td>{item.queHace}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Decisiones que me importan</h2>
      <ul>
        <li>
          <strong>Los filtros viven en la URL.</strong> La categoría y la búsqueda se
          guardan en query params, no en estado local. Así el enlace se comparte y el
          botón de atrás del navegador sigue teniendo sentido.
        </li>
        <li>
          <strong>Escribir no llena el historial.</strong> Cada tecla actualiza la URL con
          <code> replace: true</code>, para que el botón de atrás no tenga que deshacer
          letra por letra.
        </li>
        <li>
          <strong>El detalle se resuelve por ID.</strong> La ruta <code>/productos/:id</code>
          busca el producto en los datos locales. Si no existe, muestra un estado claro en
          vez de una pantalla rota.
        </li>
        <li>
          <strong>GitHub Pages necesita un fallback.</strong> Como el hosting no conoce las
          rutas del cliente, el build copia <code>index.html</code> a <code>404.html</code>.
          Así un enlace profundo sigue cargando la aplicación.
        </li>
      </ul>

      <h2>Stack</h2>
      <p>
        React 18, React Router 6, Vite, Vitest y Testing Library. Sin librería de UI: los
        estilos son CSS propio para que el foco esté en el comportamiento de las rutas.
      </p>

      <p>
        <Link className="boton" to="/productos">
          Probar el catálogo
        </Link>
      </p>
    </section>
  )
}
