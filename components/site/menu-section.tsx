'use client'

import Image from 'next/image'
import { useState } from 'react'
import { menuCategories, menuItems } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type Filter = (typeof menuCategories)[number]

const priceFormatter = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

export function MenuSection() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const items = filter === 'Todos' ? menuItems : menuItems.filter((item) => item.category === filter)

  return (
    <section id="menu" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel-strong">Menú destacado</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Nuestros platillos y bebidas estrella
          </h2>
          <p className="mt-4 text-muted-foreground">Hechos al momento con ingredientes frescos.</p>
        </div>

        <div role="group" aria-label="Filtrar por categoría" className="mt-10 flex flex-wrap justify-center gap-2">
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                'rounded-full border px-5 py-2 text-sm font-medium transition-colors',
                filter === category
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card hover:bg-secondary',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {items.map((item) => (
            <li
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md animate-in fade-in zoom-in-95 duration-300"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-sage">{item.category}</p>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-snug">{item.name}</h3>
                  <p className="shrink-0 font-serif text-lg font-semibold text-caramel-strong">
                    {priceFormatter.format(item.price)}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
