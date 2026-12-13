import { useState } from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { ALL_SERVICES } from '../data/servicesData'
import { getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'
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

function getTodayIsoDate() {
  const now = new Date()
  const offsetMs = now.getTimezoneOffset() * 60 * 1000
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0]
}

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
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const [status, setStatus] = useState('idle') // idle | success
  const [popupBlocked, setPopupBlocked] = useState(false)
  const todayIso = getTodayIsoDate()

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
    if (!form.propertyType) {
      nextErrors.propertyType = 'Please select your property type.'
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.'
    } else if (form.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Please select today or an upcoming date.'
    }
    if (!form.location.trim() || form.location.trim().length < 2) {
      nextErrors.location = 'Please enter your area in Hyderabad.'
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please enter your requirement details.'
    }

    setErrors(nextErrors)
    const errorKeys = Object.keys(nextErrors)
    if (errorKeys.length > 0) {
      const firstInvalidEl = document.getElementById(errorKeys[0])
      if (firstInvalidEl) {
        firstInvalidEl.focus()
      }
      return false
    }
    return true
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function buildSummaryText() {
    return [
      `*New Service Enquiry – ${SITE_CONFIG.brandName}*`,
      `*Name:* ${form.fullName.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      form.email.trim() ? `*Email:* ${form.email.trim()}` : null,
      `*Service:* ${form.service}`,
      `*Property Type:* ${form.propertyType}`,
      `*Preferred Date:* ${form.preferredDate}`,
      `*Location:* ${form.location.trim()}`,
      `*Requirement Details:* ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  function handleSubmit(e) {
    e.preventDefault()
    setHasAttemptedSubmit(true)
    if (!validate()) return

    const summaryText = buildSummaryText()
    const whatsappUrl = getWhatsAppHref(summaryText)
    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setPopupBlocked(!openedWindow)

    if (import.meta.env.VITE_BOOKING_ENDPOINT) {
      submitEnquiry({ ...form, sourcePage }).catch(() => {})
    }

    setStatus('success')
    if (onSuccess) onSuccess()
  }

  if (status === 'success') {
    const whatsappUrl = getWhatsAppHref(buildSummaryText())
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-[Poppins] text-xl font-bold text-[#082B67]">
          {popupBlocked ? 'Ready to Send on WhatsApp' : 'Details Sent to WhatsApp!'}
        </h3>
        <p className="mt-2 text-sm text-[#17243B]">
          Thank you, <strong>{form.fullName}</strong>. Your request for{' '}
          <strong>{form.service}</strong> in <strong>{form.location}</strong> has been formatted for{' '}
          <strong>WhatsApp ({SITE_CONFIG.whatsappDisplay})</strong>.
          {popupBlocked
            ? ' Click the button below to open WhatsApp and send your message.'
            : ' Please tap Send inside WhatsApp to complete your message.'}
        </p>

        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm text-white shadow-sm transition hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Open WhatsApp Chat</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle')
              setHasAttemptedSubmit(false)
              setErrors({})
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

  const activeErrorCount = Object.values(errors).filter(Boolean).length

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {hasAttemptedSubmit && activeErrorCount > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#E52332]/30 bg-red-50 px-4 py-3 text-xs text-[#E52332]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="font-medium">
            Please fill in all required fields highlighted below before sending to WhatsApp.
          </p>
        </div>
      )}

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
            aria-invalid={Boolean(errors.fullName)}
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
            aria-invalid={Boolean(errors.phone)}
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
            aria-invalid={Boolean(errors.email)}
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
            aria-invalid={Boolean(errors.service)}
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
            Property Type <span className="text-[#E52332]">*</span>
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            aria-invalid={Boolean(errors.propertyType)}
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
          {errors.propertyType && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.propertyType}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredDate" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Preferred Date <span className="text-[#E52332]">*</span>
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            required
            min={todayIso}
            aria-invalid={Boolean(errors.preferredDate)}
            value={form.preferredDate}
            onChange={handleChange}
            className={inputClass('preferredDate')}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="location" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
            Location / Area <span className="text-[#E52332]">*</span>{' '}
            <span className="font-normal text-[#64748B]">(Hyderabad only)</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            list="bhavani-areas"
            aria-invalid={Boolean(errors.location)}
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
          {errors.location && (
            <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.location}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-[#17243B]">
          Requirement Details <span className="text-[#E52332]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={compact ? 3 : 4}
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us about your repair, installation, or renovation requirement..."
          value={form.message}
          onChange={handleChange}
          className={inputClass('message')}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-[#E52332]">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="btn-font inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm text-white shadow-md transition hover:bg-[#1ebe5b] active:scale-[0.99]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Submit &amp; Send on WhatsApp</span>
      </button>
    </form>
  )
}
