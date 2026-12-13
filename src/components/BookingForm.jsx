import { useState } from 'react'
import { CheckCircle2, AlertCircle, Loader2, Send, Mail } from 'lucide-react'
import { ALL_SERVICES } from '../data/servicesData'
import { getMailtoHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'
import { submitEnquiry } from '../services/bookingApi'
import WhatsAppIcon from './WhatsAppIcon'

const PROPERTY_TYPES = [
  'Apartment / Flat',
  'Independent House',
  'Office / Commercial',
  'Shop / Showroom',
  'Industrial / Warehouse',
  'Other',
]

export default function BookingForm({
  defaultService = '',
  sourcePage = '',
  compact = false,
  onSuccess,
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: defaultService || '',
    propertyType: '',
    preferredDate: '',
    location: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('')

  function validate() {
    const nextErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.service) {
      nextErrors.service = 'Please select the service you require.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setErrorMessage('')

    try {
      await submitEnquiry({ ...form, sourcePage })
      setStatus('success')
      if (onSuccess) onSuccess()
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err?.message ||
          'We could not reach the booking server right now. You can send your details directly via WhatsApp or Email below.',
      )
    }
  }

  function buildSummaryText() {
    return [
      `Hello Bhavani Services, I would like to book a service:`,
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Service: ${form.service}`,
      form.propertyType ? `Property Type: ${form.propertyType}` : null,
      form.preferredDate ? `Preferred Date: ${form.preferredDate}` : null,
      form.location ? `Location: ${form.location}` : null,
      form.message ? `Details: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-[Poppins] text-xl font-bold text-[#082B67]">
          Enquiry Submitted Successfully!
        </h3>
        <p className="mt-2 text-sm text-[#17243B]">
          Thank you, <strong>{form.fullName}</strong>. Your request for{' '}
          <strong>{form.service}</strong> has been received. Our team will contact you at{' '}
          <strong>{form.phone}</strong> during business hours ({SITE_CONFIG.hoursDisplay}).
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setStatus('idle')
              setForm({
                fullName: '',
                phone: '',
                email: '',
                service: defaultService || '',
                propertyType: '',
                preferredDate: '',
                location: '',
                message: '',
              })
            }}
            className="btn-font rounded-xl border border-[#082B67] bg-white px-5 py-2.5 text-sm text-[#082B67] transition hover:bg-slate-50"
          >
            Submit Another Request
          </button>
          <a
            href={getWhatsAppHref(buildSummaryText())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm text-white transition hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Also Share on WhatsApp</span>
          </a>
        </div>
      </div>
    )
  }

  const inputClass = (field) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#17243B] placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-[#E52332] bg-red-50/40 focus:ring-[#E52332]/25'
        : 'border-slate-200 bg-[#F5F7FB]/60 focus:border-[#123F91] focus:bg-white focus:ring-[#123F91]/20'
    }`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Full Name <span className="text-[#E52332]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            className={inputClass('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Phone Number <span className="text-[#E52332]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={handleChange}
            className={inputClass('phone')}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Email Address <span className="font-normal text-[#64748B]">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass('email')}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Service Required <span className="text-[#E52332]">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={inputClass('service')}
          >
            <option value="">Select a service</option>
            {ALL_SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.service}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="propertyType" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Property Type
          </label>
          <select
            id="propertyType"
            name="propertyType"
            value={form.propertyType}
            onChange={handleChange}
            className={inputClass('propertyType')}
          >
            <option value="">Select property type</option>
            {PROPERTY_TYPES.map((pt) => (
              <option key={pt} value={pt}>
                {pt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="preferredDate" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Preferred Date
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={handleChange}
            className={inputClass('preferredDate')}
          />
        </div>

        <div>
          <label htmlFor="location" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Location / Area <span className="font-normal text-[#64748B]">(Hyderabad only)</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            list="bhavani-areas"
            placeholder="e.g. BHEL, Hyderabad"
            value={form.location}
            onChange={handleChange}
            className={inputClass('location')}
          />
          <datalist id="bhavani-areas">
            {SITE_CONFIG.serviceLocations.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
          Requirement Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          placeholder="Tell us about your repair, installation, or renovation requirement..."
          value={form.message}
          onChange={handleChange}
          className={inputClass('message')}
        />
      </div>

      {status === 'error' && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-[#17243B]">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E52332]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#E52332]">Unable to submit online right now</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{errorMessage}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={getWhatsAppHref(buildSummaryText())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-font inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs text-white transition hover:bg-[#1ebe5b]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={getMailtoHref(
                    `Service Enquiry: ${form.service || 'General'}`,
                    buildSummaryText(),
                  )}
                  className="btn-font inline-flex items-center gap-1.5 rounded-lg bg-[#082B67] px-3.5 py-2 text-xs text-white transition hover:bg-[#123F91]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-font inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 py-3.5 text-sm text-[#082B67] shadow-md transition hover:bg-[#ffd451] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting Request...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Service Request</span>
          </>
        )}
      </button>
    </form>
  )
}
