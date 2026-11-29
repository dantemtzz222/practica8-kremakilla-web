import Image from 'next/image'
import { MapPin, Star } from 'lucide-react'
import { business } from '@/lib/site-data'

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-3 py-1 text-sm font-medium text-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            Centro de San Pedro Tlaquepaque
          </p>

          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Café de especialidad y brunch hecho <em className="text-caramel-strong">con calma</em>
          </h1>

          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            En Kremakilla Café Cocina preparamos desayunos artesanales, pan recién horneado y café de especialidad en
            un rincón tranquilo de Tlaquepaque. Ven a quedarte un rato.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#menu"
              className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Ver Menú
            </a>
            <a
              href="#reservaciones"
              className="inline-flex h-12 items-center rounded-full border border-foreground/20 bg-card px-6 font-medium transition-colors hover:bg-secondary"
            >
              Reservar Mesa
            </a>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-4 ${i < 4 ? 'fill-caramel text-caramel' : 'fill-caramel/60 text-caramel'}`}
                />
              ))}
            </div>
            <p className="text-sm">
              <span className="font-semibold">{business.rating} de 5</span>{' '}
              <span className="text-muted-foreground">en Google · {business.priceRange}</span>
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-6 -right-6 hidden size-40 rounded-full bg-sage-soft md:block" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl md:aspect-square">
            <Image
              src="/images/kremakilla-real.jpg"
              alt="Fachada de Kremakilla con puertas verde azulado, mesas de terraza bajo sombrillas y una motoneta color crema"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-primary px-5 py-3 text-primary-foreground shadow-lg">
            <p className="text-xs uppercase tracking-widest text-primary-foreground/70">Abrimos</p>
            <p className="font-serif text-lg">Desde las 8:00 a.m.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
