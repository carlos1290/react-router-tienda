import audio from '../assets/audio.svg'
import hogar from '../assets/hogar.svg'
import oficina from '../assets/oficina.svg'
import accesorios from '../assets/accesorios.svg'

export const categorias = [
  { id: 'audio', nombre: 'Audio' },
  { id: 'hogar', nombre: 'Hogar' },
  { id: 'oficina', nombre: 'Oficina' },
  { id: 'accesorios', nombre: 'Accesorios' },
]

export const productos = [
  {
    id: 'aurora-one',
    nombre: 'Aurora One',
    categoria: 'audio',
    precio: 129,
    resumen: 'Parlante portátil con sonido cálido y doce horas de batería.',
    descripcion:
      'Un parlante chico que suena más grande de lo que parece. Pensado para escritorios, cocinas y viajes cortos, con controles simples y un cuerpo de aluminio reciclado.',
    detalles: ['Batería de 12 horas', 'Bluetooth 5.3', 'Cuerpo de aluminio reciclado'],
    destacado: true,
    imagen: audio,
  },
  {
    id: 'onda-mini',
    nombre: 'Onda Mini',
    categoria: 'audio',
    precio: 89,
    resumen: 'Auriculares inalámbricos livianos, con estuche de bolsillo.',
    descripcion:
      'Auriculares para el día a día: se conectan solos, se guardan en un estuche del tamaño de una caja de fósforos y aguantan una semana de uso urbano sin cargar.',
    detalles: ['Hasta 24 horas con estuche', 'Cancelación pasiva', 'Carga USB-C'],
    destacado: false,
    imagen: audio,
  },
  {
    id: 'lampara-nordica',
    nombre: 'Lámpara Nórdica',
    categoria: 'hogar',
    precio: 74,
    resumen: 'Luz cálida regulable para leer o trabajar de noche.',
    descripcion:
      'Una lámpara de mesa con pantalla de chapa pintada y brazo articulado. La luz se regula con un dial físico, sin apps ni pantallas táctiles.',
    detalles: ['Luz cálida de 2700 K', 'Dial de intensidad', 'Base de madera maciza'],
    destacado: true,
    imagen: hogar,
  },
  {
    id: 'manta-lino',
    nombre: 'Manta de Lino',
    categoria: 'hogar',
    precio: 58,
    resumen: 'Manta liviana de lino lavado para el sillón o la cama.',
    descripcion:
      'Tejida con lino de lino lavado, suave al tacto desde el primer uso. Ideal para tardes frescas y siestas cortas; se lava en lavarropas sin drama.',
    detalles: ['100% lino lavado', '130 x 170 cm', 'Costuras reforzadas'],
    destacado: false,
    imagen: hogar,
  },
  {
    id: 'cuaderno-trama',
    nombre: 'Cuaderno Trama',
    categoria: 'oficina',
    precio: 18,
    resumen: 'Cuaderno A5 con papel de 100 g y encuadernación que abre plano.',
    descripcion:
      'Para notas, bocetos y listas que sobreviven al bolsillo. El lomo cosido permite abrirlo entero y el papel aguanta tinta, lápiz y marcador sin traspasar.',
    detalles: ['A5, 160 páginas', 'Papel de 100 g/m²', 'Lomo cosido que abre plano'],
    destacado: false,
    imagen: oficina,
  },
  {
    id: 'lapiz-grafito',
    nombre: 'Lápiz Grafito',
    categoria: 'oficina',
    precio: 6,
    resumen: 'Set de tres lápices de grafito con mina blanda y cuerpo de cedro.',
    descripcion:
      'Tres durezas para distinto tipo de trazo: 2B para escribir, 4B para sombrear y 6B para dibujar. Cuerpo de cedro sin barniz para que no resbale.',
    detalles: ['Set de 3 durezas', 'Cedro sin barniz', 'Mina de 3 mm'],
    destacado: false,
    imagen: oficina,
  },
  {
    id: 'morral-sur',
    nombre: 'Morral Sur',
    categoria: 'accesorios',
    precio: 64,
    resumen: 'Morral de lona encerada con bolsillo interno para notebook.',
    descripcion:
      'Un morral para todos los días: lona encerada que aguanta lluvia fina, correas acolchadas y un bolsillo interno que protege una notebook de 14 pulgadas.',
    detalles: ['Lona encerada', 'Capacidad de 18 litros', 'Bolsillo acolchado para 14"'],
    destacado: true,
    imagen: accesorios,
  },
  {
    id: 'botella-rio',
    nombre: 'Botella Río',
    categoria: 'accesorios',
    precio: 32,
    resumen: 'Botella térmica de acero inoxidable, 750 ml y tapa hermética.',
    descripcion:
      'Mantiene el agua fría durante 24 horas y caliente durante 12. La tapa se desarma para limpiarla a fondo y no guarda olores.',
    detalles: ['750 ml', 'Acero inoxidable 18/8', 'Tapa desmontable'],
    destacado: false,
    imagen: accesorios,
  },
]

const formatoPrecio = new Intl.NumberFormat('es-UY', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatearPrecio(precio) {
  return formatoPrecio.format(precio)
}
