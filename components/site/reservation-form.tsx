'use client'

import { useEffect, useRef, useState } from 'react'
import { CalendarCheck, CheckCircle2 } from 'lucide-react'
import { business, serviceTypes, type ServiceType } from '@/lib/site-data'
import { cn } from '@/lib/utils'

type FormValues = {
  name: string
  email: string
  phone: string
  service: ServiceType | ''
  people: string
  date: string
  message: string
}

type FieldName = keyof FormValues
type Errors = Partial<Record<FieldName, string>>

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  people: '2',
  date: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function todayISO() {
  const now = new Date()
  const offset = now.getTimezoneOffset() * 60000
  return new Date(now.getTime() - offset).toISOString().slice(0, 10)
}

function validate(values: FormValues): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 3) errors.name = 'Escribe tu nombre completo.'
  if (!values.email.trim()) errors.email = 'El correo electrónico es obligatorio.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Escribe un correo válido, ej. nombre@correo.com.'
  const digits = values.phone.replace(/\D/g, '')
  if (!digits) errors.phone = 'El teléfono es obligatorio.'
  else if (digits.length !== 10) errors.phone = 'El teléfono debe tener 10 dígitos.'
  if (!values.service) errors.service = 'Selecciona un tipo de servicio.'
  const people = Number(values.people)
  if (!Number.isInteger(people) || people < 1 || people > 20) errors.people = 'Indica entre 1 y 20 personas.'
  if (!values.date) errors.date = 'Selecciona una fecha.'
  else if (values.date < todayISO()) errors.date = 'La fecha no puede ser anterior a hoy.'
  if (values.message.length > 500) errors.message = 'Máximo 500 caracteres.'
  return errors
}

const dateFormatter = new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return dateFormatter.format(new Date(y, m - 1, d))
}

export function ReservationForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [submitted, setSubmitted] = useState<FormValues | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const errors = validate(values)
  const isValid = Object.keys(errors).length === 0

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (submitted && !dialog.open) dialog.showModal()
    if (!submitted && dialog.open) dialog.close()
  }, [submitted])

  function update(field: FieldName, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!isValid) {
      setTouched({ name: true, email: true, phone: true, service: true, people: true, date: true, message: true })
      const firstInvalid = (Object.keys(errors) as FieldName[])[0]
      document.getElementById(`field-${firstInvalid}`)?.focus()
      return
    }
    setSubmitted({ ...values, name: values.name.trim(), email: values.email.trim() })
    setValues(initialValues)
    setTouched({})
  }

  const showError = (field: FieldName) => (touched[field] ? errors[field] : undefined)

  return (
    <section id="reservaciones" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-5">
        <div className="md:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-caramel-strong">Reservaciones</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Aparta tu mesa o haz tu pedido anticipado
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Cuéntanos cuándo nos visitas o cómo quieres recibir tu pedido. Te confirmaremos por teléfono o correo. Para
            eventos, llámanos al{' '}
            <a href={business.phoneHref} className="font-medium text-foreground underline underline-offset-4">
              {business.phone}
            </a>
            .
          </p>
          <div className="mt-8 hidden rounded-3xl bg-sage-soft p-6 md:block">
            <CalendarCheck className="size-7 text-sage" aria-hidden="true" />
            <p className="mt-3 font-serif text-lg font-semibold">Abrimos desde las 8:00 a.m.</p>
            <p className="mt-1 text-sm text-muted-foreground">Fines de semana recomendamos reservar con anticipación.</p>
          </div>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:grid-cols-2 md:col-span-3 md:p-8"
        >
          <Field label="Nombre completo" name="name" error={showError('name')} className="sm:col-span-2">
            <input
              id="field-name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => update('name', e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, name: true }))}
              placeholder="Ej. María López García"
              {...ariaProps('name', showError('name'))}
              className={inputClass(showError('name'))}
            />
          </Field>

          <Field label="Correo electrónico" name="email" error={showError('email')}>
            <input
              id="field-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={(e) => update('email', e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, email: true }))}
              placeholder="nombre@correo.com"
              {...ariaProps('email', showError('email'))}
              className={inputClass(showError('email'))}
            />
          </Field>

          <Field label="Teléfono" name="phone" error={showError('phone')}>
            <input
              id="field-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={(e) => update('phone', e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, phone: true }))}
              placeholder="33 1234 5678"
              {...ariaProps('phone', showError('phone'))}
              className={inputClass(showError('phone'))}
            />
          </Field>

          <fieldset className="sm:col-span-2" aria-describedby={showError('service') ? 'error-service' : undefined}>
            <legend className="mb-2 text-sm font-medium">
              Tipo de servicio <span className="text-caramel-strong">*</span>
            </legend>
            <div className="grid gap-2 sm:grid-cols-3">
              {serviceTypes.map((type, i) => (
                <label
                  key={type}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                    values.service === type ? 'border-primary bg-primary text-primary-foreground' : 'border-input hover:bg-secondary',
                  )}
                >
                  <input
                    id={i === 0 ? 'field-service' : undefined}
                    type="radio"
                    name="service"
                    value={type}
                    checked={values.service === type}
                    onChange={() => update('service', type)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      'size-4 shrink-0 rounded-full border-2',
                      values.service === type ? 'border-primary-foreground bg-caramel' : 'border-input',
                    )}
                    aria-hidden="true"
                  />
                  {type}
                </label>
              ))}
            </div>
            {showError('service') && (
              <p id="error-service" className="mt-1.5 text-sm text-destructive">
                {showError('service')}
              </p>
            )}
          </fieldset>

          <Field label="Número de personas" name="people" error={showError('people')}>
            <input
              id="field-people"
              type="number"
              min={1}
              max={20}
              inputMode="numeric"
              value={values.people}
              onChange={(e) => update('people', e.target.value)}
              {...ariaProps('people', showError('people'))}
              className={inputClass(showError('people'))}
            />
          </Field>

          <Field label="Fecha" name="date" error={showError('date')}>
            <input
              id="field-date"
              type="date"
              value={values.date}
              onChange={(e) => update('date', e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, date: true }))}
              {...ariaProps('date', showError('date'))}
              className={inputClass(showError('date'))}
            />
          </Field>

          <Field label="Mensaje o pedido especial" name="message" error={showError('message')} optional className="sm:col-span-2">
            <textarea
              id="field-message"
              rows={4}
              value={values.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder="Ej. 2 chilaquiles huérfanos y 2 lattes de vainilla, mesa cerca de la ventana..."
              {...ariaProps('message', showError('message'))}
              className={cn(inputClass(showError('message')), 'h-auto resize-y py-3')}
            />
            <p className="mt-1 text-right text-xs text-muted-foreground">{values.message.length}/500</p>
          </Field>

          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              <span className="text-caramel-strong">*</span> Campos obligatorios
            </p>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Enviar reservación
            </button>
          </div>
        </form>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setSubmitted(null)}
        aria-labelledby="confirm-title"
        className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-3xl bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-primary/60 backdrop:backdrop-blur-sm"
      >
        {submitted && (
          <div className="p-6 md:p-8">
            <div className="flex flex-col items-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-sage-soft">
                <CheckCircle2 className="size-7 text-sage" aria-hidden="true" />
              </span>
              <h2 id="confirm-title" className="mt-4 text-2xl font-semibold">
                ¡Gracias, {submitted.name.split(' ')[0]}!
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Recibimos tu solicitud. Te contactaremos pronto para confirmarla.
              </p>
            </div>

            <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-background text-sm">
              <SummaryRow label="Nombre" value={submitted.name} />
              <SummaryRow label="Correo" value={submitted.email} />
              <SummaryRow label="Teléfono" value={submitted.phone} />
              <SummaryRow label="Servicio" value={submitted.service} />
              <SummaryRow label="Personas" value={submitted.people} />
              <SummaryRow label="Fecha" value={formatDate(submitted.date)} />
              {submitted.message && <SummaryRow label="Mensaje" value={submitted.message} />}
            </dl>

            <button
              type="button"
              autoFocus
              onClick={() => setSubmitted(null)}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary font-medium text-primary-foreground hover:bg-primary/90"
            >
              Listo
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}

function ariaProps(field: FieldName, error?: string) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `error-${field}` : undefined,
    'aria-required': field !== 'message' ? true : undefined,
  }
}

function inputClass(error?: string) {
  return cn(
    'h-11 w-full rounded-xl border bg-background px-3 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring',
    error ? 'border-destructive' : 'border-input',
  )
}

function Field({
  label,
  name,
  error,
  optional,
  className,
  children,
}: {
  label: string
  name: FieldName
  error?: string
  optional?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={`field-${name}`} className="mb-2 block text-sm font-medium">
        {label} {optional ? <span className="text-muted-foreground">(opcional)</span> : <span className="text-caramel-strong">*</span>}
      </label>
      {children}
      {error && (
        <p id={`error-${name}`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-4 px-4 py-2.5">
      <dt className="w-20 shrink-0 font-medium text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words">{value}</dd>
    </div>
  )
}
