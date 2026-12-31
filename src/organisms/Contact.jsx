import { useState, useEffect, useRef, useCallback } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, Send, AlertCircle, CheckCircle } from 'lucide-react'
import { Youtube } from '../atoms/BrandIcons'
import SectionTitle from '../atoms/SectionTitle'
import ContactLink from '../molecules/ContactLink'
import Button from '../atoms/Button'
import { getEmail } from '../utils/email'

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Config de EmailJS leida en build. Si falta alguna, no intentamos enviar
// y mostramos directamente el contacto por email.
const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const emailjsReady = Object.values(emailjsConfig).every(Boolean)

// reCAPTCHA v2 es opcional: si no hay site key, el form funciona sin captcha.
const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY
const recaptchaEnabled = Boolean(recaptchaSiteKey)

const youtubeLink = {
  href: 'https://youtube.com/@codeaseguro',
  icon: Youtube,
  label: 'Canal de YouTube Codea Seguro',
}

const inputBase =
  'w-full rounded-lg border bg-white px-4 py-2.5 text-base text-ink placeholder:text-slate-400 transition-colors focus:outline-hidden focus:ring-4'
const inputOk =
  'border-slate-300 focus:border-brand-500 focus:ring-brand-100'
const inputError = 'border-red-500 focus:border-red-500 focus:ring-red-100'

function FieldError({ id, children }) {
  return (
    <p id={id} className="mt-1.5 text-sm text-red-600 flex items-center gap-1" role="alert">
      <AlertCircle size={14} aria-hidden="true" />
      {children}
    </p>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  // Honeypot: un bot que autocompleta campos lo llena; una persona nunca lo ve.
  const [botField, setBotField] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [captchaError, setCaptchaError] = useState(false)
  const widgetIdRef = useRef(null)
  // El email se arma recien en el navegador (ver utils/email.js)
  const [contactEmail, setContactEmail] = useState('')

  useEffect(() => {
    setContactEmail(getEmail())
  }, [])

  // Carga el script de Google reCAPTCHA una sola vez (solo si hay site key).
  useEffect(() => {
    if (!recaptchaEnabled) return
    if (document.querySelector('script[data-recaptcha]')) return
    const script = document.createElement('script')
    script.src = 'https://www.google.com/recaptcha/api.js?render=explicit'
    script.async = true
    script.defer = true
    script.dataset.recaptcha = 'true'
    document.head.appendChild(script)
  }, [])

  // Dibuja el widget cuando el contenedor aparece en el DOM.
  const renderCaptcha = useCallback((node) => {
    if (!recaptchaEnabled || !node || node.childElementCount > 0) return
    const tryRender = () => {
      if (window.grecaptcha && window.grecaptcha.render) {
        widgetIdRef.current = window.grecaptcha.render(node, { sitekey: recaptchaSiteKey })
      } else {
        setTimeout(tryRender, 300)
      }
    }
    tryRender()
  }, [])

  const contactLinks = [
    ...(contactEmail
      ? [{ href: `mailto:${contactEmail}`, icon: Mail, label: 'Enviarme un email' }]
      : []),
    youtubeLink,
  ]

  const validate = () => {
    const next = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'El nombre debe tener al menos 2 caracteres.'
    }
    if (!validateEmail(form.email)) {
      next.email = 'Ingresa un email valido.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'El mensaje debe tener al menos 10 caracteres.'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Si el honeypot tiene algo, fue un bot: cortamos en silencio.
    if (botField) {
      setStatus('success')
      return
    }
    const next = validate()
    if (Object.keys(next).length > 0) {
      setErrors(next)
      return
    }
    if (!emailjsReady) {
      setStatus('error')
      return
    }
    // Verificacion del captcha (si esta habilitado).
    let captchaToken
    if (recaptchaEnabled) {
      captchaToken = window.grecaptcha?.getResponse(widgetIdRef.current)
      if (!captchaToken) {
        setCaptchaError(true)
        return
      }
      setCaptchaError(false)
    }
    setSubmitting(true)
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          ...(captchaToken ? { 'g-recaptcha-response': captchaToken } : {}),
        },
        emailjsConfig.publicKey,
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    } finally {
      setSubmitting(false)
      if (recaptchaEnabled) window.grecaptcha?.reset(widgetIdRef.current)
    }
  }

  const labelClass = 'block text-sm font-semibold text-slate-700 mb-1.5'

  return (
    <section id="contacto" className="section-padding bg-slate-50" aria-label="Seccion de contacto">
      <div className="container-max">
        <SectionTitle>Contame tu proyecto</SectionTitle>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="flex flex-col gap-4">
            <p className="text-lg text-slate-600 leading-relaxed">
              ¿Tenés una idea, un producto que necesita crecer o un sistema que querés mejorar?
              Escribime con una breve descripción de lo que buscás y te respondo para coordinar una
              primera charla.
            </p>
            <p className="text-slate-500 leading-relaxed mb-4">
              Si querés aprender a programar o tenés una idea de contenido para el canal, también
              podés escribirme.
            </p>
            <div className="flex gap-3">
              {contactLinks.map((link) => (
                <ContactLink key={link.href} {...link} />
              ))}
            </div>
          </div>

          <div className="card p-6 md:p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CheckCircle size={48} className="text-brand-500" aria-hidden="true" />
                <p className="font-heading font-semibold text-xl text-ink">Mensaje enviado</p>
                <p className="text-slate-600">En cuanto lo vea te respondo.</p>
                <Button onClick={() => setStatus(null)} variant="secondary">
                  Enviar otro
                </Button>
              </div>
            ) : status === 'error' ? (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <AlertCircle size={48} className="text-red-500" aria-hidden="true" />
                <p className="font-heading font-semibold text-xl text-ink">Algo salio mal</p>
                <p className="text-slate-600">
                  Intenta de nuevo o{' '}
                  <a href={`mailto:${contactEmail}`} className="font-semibold text-brand-700 underline underline-offset-4">
                    escribime por email
                  </a>
                </p>
                <Button onClick={() => setStatus(null)} variant="secondary">
                  Reintentar
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Formulario de contacto">
                {/* Honeypot anti-bot: oculto para personas, ignorado por lectores de pantalla */}
                <div className="absolute left-[-9999px]" aria-hidden="true">
                  <label htmlFor="contact-website">No completar este campo</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      maxLength={80}
                      autoComplete="name"
                      className={`${inputBase} ${errors.name ? inputError : inputOk}`}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <FieldError id="error-name">{errors.name}</FieldError>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      maxLength={120}
                      autoComplete="email"
                      className={`${inputBase} ${errors.email ? inputError : inputOk}`}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <FieldError id="error-email">{errors.email}</FieldError>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      Mensaje
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      maxLength={1000}
                      rows={5}
                      className={`${inputBase} resize-none ${errors.message ? inputError : inputOk}`}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && <FieldError id="error-message">{errors.message}</FieldError>}
                  </div>

                  {recaptchaEnabled && (
                    <div>
                      <div ref={renderCaptcha} />
                      {captchaError && (
                        <FieldError id="error-captcha">
                          Confirmá que no sos un robot.
                        </FieldError>
                      )}
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    className="w-full justify-center"
                  >
                    <Send size={16} aria-hidden="true" />
                    {submitting ? 'Enviando...' : 'Enviar mensaje'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
