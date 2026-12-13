import { CalendarCheck, PhoneCall } from 'lucide-react'
import techCrossedImg from '../assets/extracted/technician-arms-crossed.png'
import { getTelHref, getWhatsAppHref } from '../data/siteConfig'
import WhatsAppIcon from './WhatsAppIcon'

export default function CTABanner({
  heading = 'Need Reliable Home or Office Maintenance?',
  subtext = 'Get professional, affordable, and on-time assistance from Bhavani Services.',
  serviceName,
  onBookClick,
}) {
  const waMsg = serviceName
    ? `Hello Bhavani Services, I would like to enquire about ${serviceName}.`
    : undefined

  return (
    <section className="border-t-4 border-[#FFC928] bg-[#082B67] py-10 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:px-8">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#FFC928] bg-white shadow-lg sm:h-24 sm:w-24">
            <img
              src={techCrossedImg}
              alt="Bhavani Services technician ready to help"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="max-w-xl">
            <h2 className="text-2xl font-bold text-white sm:text-[28px]">{heading}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {subtext}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:shrink-0 lg:flex-nowrap">
          {onBookClick && (
            <button
              type="button"
              onClick={onBookClick}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3.5 text-sm whitespace-nowrap text-[#082B67] shadow-md transition hover:bg-[#ffd451] active:scale-[0.98]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{serviceName ? `Book ${serviceName}` : 'Book a Service'}</span>
            </button>
          )}

          <a
            href={getTelHref()}
            className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm whitespace-nowrap text-[#082B67] shadow transition hover:bg-slate-100"
          >
            <PhoneCall className="h-4 w-4 shrink-0 text-[#E52332]" strokeWidth={2} aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={getWhatsAppHref(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm whitespace-nowrap text-white shadow transition hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  )
}
