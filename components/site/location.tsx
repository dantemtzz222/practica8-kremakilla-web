import { Clock, MapPin, Navigation, Phone, Wallet } from 'lucide-react'
import { business } from '@/lib/site-data'

export function Location() {
  return (
    <section id="ubicacion" className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel">Ubicación y horarios</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Te esperamos en el Centro de Tlaquepaque
          </h2>

          <div className="mt-8 rounded-3xl bg-background p-6 text-foreground shadow-lg md:p-8">
            <ul className="flex flex-col gap-5">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-caramel-strong" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Dirección</p>
                  <p className="text-muted-foreground">{business.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-caramel-strong" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Horario</p>
                  <p className="text-muted-foreground">Abierto desde las 8:00 a.m.</p>
                  <p className="text-sm text-muted-foreground">Consulta disponibilidad para eventos y reservaciones.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-caramel-strong" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Teléfono</p>
                  <a href={business.phoneHref} className="text-muted-foreground underline-offset-4 hover:underline">
                    {business.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Wallet className="mt-0.5 size-5 shrink-0 text-caramel-strong" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Precio promedio</p>
                  <p className="text-muted-foreground">{business.priceRange}</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Abrir en Google Maps
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-foreground/20 px-5 font-medium transition-colors hover:bg-secondary"
              >
                <Phone className="size-4" aria-hidden="true" />
                Llamar
              </a>
            </div>
          </div>
        </div>

        <div className="min-h-80 overflow-hidden rounded-3xl border border-primary-foreground/10">
          <iframe
            title="Mapa de Kremakilla Café Cocina en Tlaquepaque"
            src={business.mapsEmbedUrl}
            className="size-full min-h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
