import Image from 'next/image'
import { Bike, HeartHandshake, Leaf, ShoppingBag, UtensilsCrossed } from 'lucide-react'

const values = [
  {
    icon: Leaf,
    title: 'Atmósfera tranquila',
    text: 'Un espacio cálido y sin prisas para platicar, leer o trabajar con un buen café.',
  },
  {
    icon: HeartHandshake,
    title: 'Servicio amable',
    text: 'Te atendemos como en casa, con recomendaciones honestas y una sonrisa.',
  },
]

const services = [
  { icon: UtensilsCrossed, title: 'Consumo en el lugar', text: 'Disfruta tu brunch en nuestras mesas.' },
  { icon: ShoppingBag, title: 'Pick-up', text: 'Pide con anticipación y recoge en la puerta.' },
  { icon: Bike, title: 'Delivery', text: 'Llevamos tu desayuno hasta tu domicilio.' },
]

export function Essence() {
  return (
    <section id="nosotros" className="bg-secondary/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/interior.png"
              alt="Interior acogedor de Kremakilla Café Cocina con plantas y mesas de madera"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-caramel-strong">Nuestra Esencia</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              Un rincón para desayunar sin prisa en Tlaquepaque
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Somos una cafetería de especialidad y cocina de brunch artesanal. Seleccionamos nuestro café con cuidado,
              horneamos a diario y cocinamos platillos generosos a precios accesibles.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border border-border bg-card p-5">
                  <Icon className="size-6 text-sage" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-center text-2xl font-semibold">Elige cómo disfrutarnos</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center rounded-2xl bg-card p-6 text-center shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-full bg-caramel/15 text-caramel-strong">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h4 className="mt-4 font-serif text-lg font-semibold">{title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
