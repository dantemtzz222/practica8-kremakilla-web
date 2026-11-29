/* eslint-disable @next/next/no-img-element */
import { Coffee } from 'lucide-react'
import { business, navLinks } from '@/lib/site-data'

const academicInfo = [
  { label: 'Alumno', value: 'Dante Martínez Ruiz' },
  { label: 'Materia', value: 'Desarrollo de aplicaciones web en la nube y móviles' },
  { label: 'Profesor', value: 'Zeus Emanuel Gutiérrez Cobián' },
  { label: 'Calendario', value: '2026-B' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Coffee className="size-4" aria-hidden="true" />
            </span>
            <span className="font-serif text-xl font-semibold">{business.shortName}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {business.address}
            <br />
            Tel. {business.phone}
          </p>
          <nav aria-label="Pie de página" className="mt-4">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-caramel-strong">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <h2 className="font-serif text-lg font-semibold">Proyecto académico</h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            {academicInfo.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="font-semibold">{label}:</dt>
                <dd className="text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="text-sm font-semibold">Institución</p>
          <div className="flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-4">
            <img src="/logo-cucei.png" alt="Logo CUCEI" className="h-14 w-auto object-contain" />
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © 2026 {business.name}. Sitio realizado con fines académicos.
      </div>
    </footer>
  )
}
