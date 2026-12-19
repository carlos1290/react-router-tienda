# React Router Tienda

Tienda ficticia en React que existe para mostrar una navegación real hecha con
React Router: rutas anidadas con layout compartido, detalle de producto por ID,
filtros de catálogo que viven en la URL y páginas 404 que no dejan al usuario
en un callejón sin salida.

🌐 **Demo en vivo:** <https://carlos1290.github.io/react-router-tienda/>

![Home de la tienda ficticia](docs/captura-home.jpg)

## Qué incluye

- **Catálogo de 8 productos** en 4 categorías (Audio, Hogar, Oficina,
  Accesorios), con nombre, resumen, descripción, detalles, precio e
  ilustración por categoría. Los precios se formatean con
  `Intl.NumberFormat('es-UY', { style: 'currency', currency: 'USD' })`.
- **Filtros en la URL:** la categoría y la búsqueda viajan como query params
  (`/productos?categoria=audio&q=parlante`), así el enlace se puede compartir
  con el filtro puesto. La búsqueda ignora mayúsculas y diacríticos.
- **Detalle por ID** (`/productos/:id`) con migas de pan (`aria-current`),
  lista de detalles y botón para volver atrás en el historial.
- **Doble 404:** una ruta comodín para direcciones desconocidas y una página
  propia cuando el producto del enlace no existe.
- **Accesibilidad básica:** labels en los campos, `aria-pressed` en los chips
  de categoría, contador de resultados con `role="status"` y estado vacío
  cuando ningún producto coincide con los filtros.

## Rutas

| Ruta | Página |
| --- | --- |
| `/` | Inicio, con selección de productos destacados |
| `/productos` | Catálogo filtrable (`?categoria=` y `?q=`) |
| `/productos/:id` | Detalle de un producto |
| `/sobrenosotros` | Cómo está hecho el sitio |
| `*` | Página no encontrada |

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework | React 18.3 |
| Routing | React Router 7.18 (data router con `createBrowserRouter`) |
| Build / dev server | Vite 8 con `@vitejs/plugin-react-swc` |
| Tests | Vitest + React Testing Library + jest-dom |
| Calidad | ESLint (react, react-hooks, react-refresh) |
| Deploy | GitHub Actions → GitHub Pages |

## Estructura

```
src/
├── main.jsx              # Crea el router y monta la app
├── routes.jsx            # Definición de rutas anidadas bajo <Layout />
├── layouts/Layout.jsx    # Encabezado y pie compartidos (Outlet)
├── componentes/
│   ├── Navbar.jsx
│   └── ProductoCard.jsx  # Tarjeta con PropTypes
├── pages/
│   ├── Home.jsx
│   ├── Productos.jsx     # Filtros en query params
│   ├── ProductoDetalle.jsx
│   ├── Sobrenosotros.jsx
│   └── NotFound.jsx
├── data/productos.js     # Catálogo local: 8 productos y 4 categorías
└── test/navigate.test.jsx
```

## Desarrollo local

Requiere Node ≥ 24 (ver `.nvmrc` y el campo `engines`).

```
npm ci
npm run dev        # http://localhost:5173/react-router-tienda/
npm run lint
npm run test:run   # 4 tests de navegación con MemoryRouter
npm run build
npm run preview
```

El `base: '/react-router-tienda/'` de `vite.config.js` aplica también al
servidor de desarrollo, por eso la URL local incluye ese prefijo.

## Despliegue

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: instala con
Node 24, corre lint y tests, compila, copia `dist/index.html` como
`dist/404.html` y publica el artefacto en GitHub Pages. Esa copia es el
fallback SPA para que un refresh o un enlace directo a `/productos/:id`
abra la app en la ruta correcta en lugar del 404 de Pages.

## Limitaciones conocidas

- Es un catálogo demostrativo: los datos viven en `src/data/productos.js`,
  sin backend, carrito ni pagos.
- Las ilustraciones son SVG por categoría, reutilizadas entre productos.
