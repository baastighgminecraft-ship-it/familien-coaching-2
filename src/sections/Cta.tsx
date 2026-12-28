import { ArrowRight, Check, CircleAlert, LoaderCircle } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { useContent, useI18n } from '../i18n'
import { LEADS_ENDPOINT, legalHref } from '../lib/links'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_MESSAGE = 1000
const TOPIC_EVENT = 'herzfaden:topic'

type FieldKey = 'name' | 'email' | 'consent' | 'message'
type FieldErrors = Partial<Record<FieldKey, string>>

const fieldClass =
  'depth relative h-12 w-full rounded-control bg-bg/70 px-4 text-[15px] text-fg placeholder:text-faint backdrop-blur transition-shadow focus:[--depth-edge:var(--edge-focus)] aria-[invalid=true]:[--depth-edge:var(--color-accent-3)]'

const labelClass = 'mb-1.5 block text-[13px] font-medium text-fg'

export function Cta() {
  const { cta } = useContent()
  const { locale } = useI18n()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)

  const mountedAt = useRef(Date.now())
  const sendingRef = useRef(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  // Pricing cards can preselect the matching topic when they link here.
  useEffect(() => {
    const onTopic = (event: Event) => {
      const value = (event as CustomEvent<string>).detail
      if (cta.topicOptions.some((option) => option.value === value)) setTopic(value)
    }
    window.addEventListener(TOPIC_EVENT, onTopic)
    return () => window.removeEventListener(TOPIC_EVENT, onTopic)
  }, [cta.topicOptions])

  useEffect(() => {
    if (done) successRef.current?.focus()
  }, [done])

  function focusFirstError(next: FieldErrors) {
    if (next.name) nameRef.current?.focus()
    else if (next.email) emailRef.current?.focus()
    else if (next.message) messageRef.current?.focus()
    else if (next.consent) consentRef.current?.focus()
  }

  function reset() {
    setName('')
    setEmail('')
    setPhone('')
    setTopic('')
    setMessage('')
    setConsent(false)
    setWebsite('')
    setErrors({})
    setFormError('')
    setDone(false)
    mountedAt.current = Date.now()
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (sendingRef.current) return

    const next: FieldErrors = {}
    if (!name.trim()) next.name = cta.errors.name
    if (!EMAIL_PATTERN.test(email.trim())) next.email = cta.errors.invalidEmail
    if (message.trim().length > MAX_MESSAGE) next.message = cta.errors.message
    if (!consent) next.consent = cta.errors.consent
    setErrors(next)
    setFormError('')
    if (Object.keys(next).length > 0) {
      focusFirstError(next)
      return
    }

    sendingRef.current = true
    setSending(true)
    try {
      const controller = new AbortController()
      const timer = window.setTimeout(() => controller.abort(), 15_000)
      const response = await fetch(LEADS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          topic,
          message: message.trim(),
          locale,
          consent: true,
          website,
          elapsedMs: Date.now() - mountedAt.current,
        }),
        signal: controller.signal,
      }).finally(() => window.clearTimeout(timer))

      const body = (await response.json().catch(() => null)) as { ok?: boolean; code?: string } | null
      if (response.ok && body?.ok) {
        setDone(true)
        return
      }

      const code = body?.code ?? ''
      if (code === 'invalid_name') {
        const fieldError = { name: cta.errors.name }
        setErrors(fieldError)
        focusFirstError(fieldError)
      } else if (code === 'invalid_email') {
        const fieldError = { email: cta.errors.invalidEmail }
        setErrors(fieldError)
        focusFirstError(fieldError)
      } else if (code === 'invalid_message') {
        const fieldError = { message: cta.errors.message }
        setErrors(fieldError)
        focusFirstError(fieldError)
      } else if (code === 'rate_limited') {
        setFormError(cta.errors.rate)
      } else if (code === 'storage_unavailable' || code === 'storage_failed') {
        setFormError(cta.errors.storage)
      } else {
        setFormError(cta.errors.generic)
      }
    } catch {
      setFormError(cta.errors.network)
    } finally {
      sendingRef.current = false
      setSending(false)
    }
  }

  return (
    <section id="cta" className="scroll-mt-24 py-12">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[32px] bg-surface px-5 py-16 shadow-glow sm:px-12 sm:py-20">
            <Aurora intensity={0.8} />
            <div aria-hidden className="grid-lines absolute inset-0" />
            <div aria-hidden className="noise pointer-events-none absolute inset-0" />
            <div className="relative mx-auto max-w-2xl">
              <div className="text-center">
                <p className="text-[13px] font-medium text-accent">{cta.eyebrow}</p>
                <h2 className="mt-3 text-balance text-[34px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[48px]">
                  {cta.title}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-pretty text-[16px] text-muted sm:text-[18px]">{cta.description}</p>
              </div>

              {done ? (
                <div
                  ref={successRef}
                  role="status"
                  tabIndex={-1}
                  className="depth relative mx-auto mt-9 max-w-lg rounded-card-lg bg-surface p-6 text-center shadow-glow outline-none sm:p-8"
                >
                  <span className="mx-auto grid size-12 place-items-center rounded-[16px] bg-accent-2/15 text-accent-2">
                    <Check className="size-6" aria-hidden />
                  </span>
                  <p className="mt-4 text-[20px] font-semibold tracking-tight text-fg">{cta.successTitle}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{cta.successText}</p>
                  <Button variant="secondary" className="mt-6" onClick={reset}>
                    {cta.successReset}
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="relative mx-auto mt-9 text-left">
                  <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cta-name" className={labelClass}>
                        {cta.nameLabel} <span className="text-accent">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="cta-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={80}
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value)
                          if (errors.name) setErrors((current) => ({ ...current, name: undefined }))
                        }}
                        placeholder={cta.namePlaceholder}
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? 'cta-name-error' : undefined}
                        className={fieldClass}
                      />
                      {errors.name && (
                        <p id="cta-name-error" className="mt-1.5 text-[13px] text-accent-3">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cta-email" className={labelClass}>
                        {cta.emailLabel} <span className="text-accent">*</span>
                      </label>
                      <input
                        ref={emailRef}
                        id="cta-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value)
                          if (errors.email) setErrors((current) => ({ ...current, email: undefined }))
                        }}
                        placeholder={cta.emailPlaceholder}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? 'cta-email-error' : undefined}
                        className={fieldClass}
                      />
                      {errors.email && (
                        <p id="cta-email-error" className="mt-1.5 text-[13px] text-accent-3">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cta-phone" className={labelClass}>
                        {cta.phoneLabel}
                      </label>
                      <input
                        id="cta-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={40}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder={cta.phonePlaceholder}
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="cta-topic" className={labelClass}>
                        {cta.topicLabel}
                      </label>
                      <select
                        id="cta-topic"
                        name="topic"
                        value={topic}
                        onChange={(event) => setTopic(event.target.value)}
                        className={fieldClass}
                      >
                        <option value="">{cta.topicPlaceholder}</option>
                        {cta.topicOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="cta-message" className={labelClass}>
                        {cta.messageLabel}
                      </label>
                      <textarea
                        ref={messageRef}
                        id="cta-message"
                        name="message"
                        rows={4}
                        maxLength={MAX_MESSAGE + 200}
                        value={message}
                        onChange={(event) => {
                          setMessage(event.target.value)
                          if (errors.message) setErrors((current) => ({ ...current, message: undefined }))
                        }}
                        placeholder={cta.messagePlaceholder}
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={errors.message ? 'cta-message-error' : undefined}
                        className="depth relative block min-h-[116px] w-full resize-y rounded-control bg-bg/70 px-4 py-3 text-[15px] leading-relaxed text-fg placeholder:text-faint backdrop-blur transition-shadow focus:[--depth-edge:var(--edge-focus)] aria-[invalid=true]:[--depth-edge:var(--color-accent-3)]"
                      />
                      {errors.message && (
                        <p id="cta-message-error" className="mt-1.5 text-[13px] text-accent-3">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Honeypot: hidden from people and assistive technology, filled only by bots. */}
                    <div aria-hidden className="pointer-events-none absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
                      <label htmlFor="cta-website">{cta.honeypotLabel}</label>
                      <input
                        id="cta-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(event) => setWebsite(event.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="cta-consent" className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-muted">
                      <input
                        ref={consentRef}
                        id="cta-consent"
                        name="consent"
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(event) => {
                          setConsent(event.target.checked)
                          if (errors.consent) setErrors((current) => ({ ...current, consent: undefined }))
                        }}
                        aria-invalid={errors.consent ? true : undefined}
                        aria-describedby={errors.consent ? 'cta-consent-error' : undefined}
                        className="mt-0.5 size-[18px] shrink-0 cursor-pointer rounded-[5px] accent-[var(--color-accent)]"
                      />
                      <span>{cta.consent}</span>
                    </label>
                    {errors.consent && (
                      <p id="cta-consent-error" className="mt-1.5 text-[13px] text-accent-3">
                        {errors.consent}
                      </p>
                    )}
                    <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 pl-[30px] text-[12.5px] text-faint">
                      <span>{cta.linksPrefix}</span>
                      <a
                        href={legalHref('datenschutz')}
                        className="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
                      >
                        {cta.privacyLabel}
                      </a>
                      <span aria-hidden>·</span>
                      <a
                        href={legalHref('agb')}
                        className="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
                      >
                        {cta.termsLabel}
                      </a>
                      <span aria-hidden>·</span>
                      <a
                        href={legalHref('cookies')}
                        className="font-medium text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent"
                      >
                        {cta.cookiesLabel}
                      </a>
                    </p>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="mt-5 flex items-start gap-2 rounded-control bg-accent-3/10 px-4 py-3 text-[14px] leading-snug text-accent-3"
                    >
                      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
                      {formError}
                    </p>
                  )}

                  <div className="mt-6 flex flex-col items-center gap-3">
                    <Button size="lg" type="submit" disabled={sending} className="w-full sm:w-auto sm:min-w-[240px]">
                      {sending ? (
                        <>
                          <LoaderCircle className="animate-spin" aria-hidden />
                          {cta.sending}
                        </>
                      ) : (
                        <>
                          {cta.button}
                          <ArrowRight aria-hidden />
                        </>
                      )}
                    </Button>
                    <p className="text-center text-[12.5px] text-faint">{cta.note}</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
