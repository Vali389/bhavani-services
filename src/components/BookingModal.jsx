import { useEffect } from 'react'
import { X, PhoneCall } from 'lucide-react'
import { getTelHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'
import BookingForm from './BookingForm'
import WhatsAppIcon from './WhatsAppIcon'

export default function BookingModal({ isOpen, defaultService, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#082B67]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-[#082B67] px-6 py-4 text-white">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FFC928] uppercase">
              {SITE_CONFIG.brandName}
            </p>
            <h2 id="booking-modal-title" className="text-lg font-bold text-white sm:text-xl">
              Book a Service
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F7FB] px-4 py-3 text-xs text-[#17243B]">
            <span>Need urgent assistance? Reach us directly:</span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getTelHref()}
                className="inline-flex items-center gap-1.5 font-semibold text-[#082B67] hover:text-[#E52332]"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#E52332]" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppHref(
                  defaultService
                    ? `Hello Bhavani Services, I would like to book ${defaultService}.`
                    : undefined,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#15803D] hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4" badge />
                <span>{SITE_CONFIG.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <BookingForm
            key={defaultService || 'default'}
            defaultService={defaultService}
            sourcePage="booking-modal"
            compact
          />
        </div>
      </div>
    </div>
  )
}
