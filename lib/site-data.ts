export const business = {
  name: 'Kremakilla Café Cocina',
  shortName: 'Kremakilla',
  address: 'Calle Contreras Medellín 122, Centro, 45500 San Pedro Tlaquepaque, Jal.',
  phone: '33 1075 1811',
  phoneHref: 'tel:+523310751811',
  rating: 4.7,
  priceRange: '$200 – $300 MXN por persona',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kremakilla+Caf%C3%A9+Cocina+Calle+Contreras+Medell%C3%ADn+122+San+Pedro+Tlaquepaque',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Calle+Contreras+Medell%C3%ADn+122,+Centro,+45500+San+Pedro+Tlaquepaque,+Jal.&output=embed',
}

export const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#menu', label: 'Menú' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#reservaciones', label: 'Reservaciones' },
]

export type MenuCategory = 'Desayunos' | 'Panadería' | 'Bebidas'

export type MenuItem = {
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string
  tag?: string
}

export const menuCategories: Array<'Todos' | MenuCategory> = ['Todos', 'Desayunos', 'Panadería', 'Bebidas']

export const menuItems: MenuItem[] = [
  {
    name: 'Chilaquiles Huérfanos',
    description: 'Crujientes totopos bañados en salsa de la casa con toppings artesanales.',
    price: 165,
    category: 'Desayunos',
    image: '/images/chilaquiles.png',
    tag: 'El favorito',
  },
  {
    name: 'Tostada Francesa',
    description: 'Pan brioche sellado a la mantequilla con frutos rojos, crema batida y miel de maple.',
    price: 155,
    category: 'Desayunos',
    image: '/images/tostada-francesa.png',
  },
  {
    name: 'Croissant Maple',
    description: 'Hojaldre recién horneado con glaseado suave de maple.',
    price: 85,
    category: 'Panadería',
    image: '/images/croissant-maple.png',
    tag: 'Recién horneado',
  },
  {
    name: 'Latte de Vainilla',
    description: 'Espresso de especialidad con leche texturizada y esencia natural de vainilla.',
    price: 75,
    category: 'Bebidas',
    image: '/images/latte-vainilla.png',
  },
]

export const serviceTypes = ['Consumo en el lugar', 'Retiro en puerta', 'Entrega a domicilio'] as const
export type ServiceType = (typeof serviceTypes)[number]
