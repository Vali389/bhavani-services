import {
  CalendarCheck,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  PhoneCall,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import contactHeroImg from '../assets/extracted/contact-hero.png'
import contactHeroBg from '../assets/hero-bgs/contact-bg.png'
import BookingForm from '../components/BookingForm'
import SEO from '../components/SEO'
import ServiceIcon from '../components/ServiceIcon'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { ALL_SERVICES } from '../data/servicesData'
import { getMailtoHref, getTelHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'

export default function ContactPage({ onBookClick }) {
  return (
    <>
      <SEO
        title="Contact Us | Book Home & Office Maintenance"
        description={`Get in touch with Bhavani Services at ${SITE_CONFIG.phoneDisplay} or WhatsApp ${SITE_CONFIG.whatsappDisplay} for reliable maintenance and renovation services in ${SITE_CONFIG.primaryArea}.`}
      />

      {/* Section 1: Contact Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div className="relative hidden lg:flex lg:h-[370px] xl:h-[420px] 2xl:h-[470px] lg:items-center">
          <img
            src={contactHeroBg}
            alt="Contact Bhavani Services via phone, WhatsApp, email, or location support"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-white/40 via-white/20 to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-[430px] xl:max-w-lg">
              <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-[#64748B]">
                <Link to="/" className="font-medium hover:text-[#082B67]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-semibold text-[#E52332]">Contact Us</span>
              </nav>

              <h1 className="text-3xl font-extrabold text-[#082B67] lg:text-[42px]">
                Contact <span className="text-[#E52332]">Bhavani Services</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#17243B] lg:text-base">
                Get in Touch for Reliable &amp; Hassle-Free Services across{' '}
                {SITE_CONFIG.primaryArea}.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={getTelHref()}
                  className="btn-font inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm text-[#082B67] shadow-sm transition hover:bg-[#ffd451]"
                >
                  <PhoneCall className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-font inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm text-white shadow-sm transition hover:bg-[#1ebe5b]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden">
          <div className="mx-auto max-w-7xl px-4 pt-7 pb-5 sm:px-6">
            <nav aria-label="Breadcrumb" className="mb-2.5 flex items-center gap-1.5 text-xs text-[#64748B]">
              <Link to="/" className="font-medium hover:text-[#082B67]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-semibold text-[#E52332]">Contact Us</span>
            </nav>
            <h1 className="text-2xl font-extrabold text-[#082B67] sm:text-3xl">
              Contact <span className="text-[#E52332]">Bhavani Services</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Get in Touch for Reliable &amp; Hassle-Free Services across{' '}
              {SITE_CONFIG.primaryArea}.
            </p>
          </div>
          <img
            src={contactHeroBg}
            alt="Contact Bhavani Services via phone, WhatsApp, email, or location support"
            className="aspect-[3/1] w-full object-cover object-center"
          />
        </div>
      </section>

      {/* Section 2 & 3: Contact Info + Enquiry Form */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Information Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 card-shadow">
              <img
                src={contactHeroImg}
                alt="Bhavani Services customer support team"
                className="aspect-[16/8] w-full rounded-xl object-cover object-top"
              />
            </div>

            <div>
              <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                We’re Here to Help You
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#082B67] sm:text-3xl">
                Reach Our Team Directly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                Have a maintenance request, installation query, or renovation estimate in mind?
                Call, WhatsApp, email, or submit the form.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={getTelHref()}
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow transition hover:border-[#123F91]/40"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
                  <PhoneCall className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">Call Us</p>
                  <p className="font-[Poppins] text-base font-bold text-[#082B67]">
                    {SITE_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow transition hover:border-[#25D366]"
              >
                <WhatsAppIcon className="h-11 w-11 shrink-0" badge />
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">WhatsApp Us</p>
                  <p className="font-[Poppins] text-base font-bold text-[#082B67]">
                    {SITE_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={getMailtoHref()}
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow transition hover:border-[#123F91]/40"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                  <Mail className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#64748B]">Email Us</p>
                  <p className="truncate font-[Poppins] text-sm font-bold text-[#082B67] sm:text-base">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                  <MapPin className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">Address &amp; Service Area</p>
                  <p className="font-[Poppins] text-sm font-bold text-[#082B67] sm:text-base">
                    {SITE_CONFIG.address}
                  </p>
                  <p className="text-xs text-[#64748B]">Services available in Hyderabad only</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 card-shadow sm:col-span-2 lg:col-span-1">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                  <Clock className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">Business Hours</p>
                  <p className="font-[Poppins] text-sm font-bold text-[#082B67]">
                    {SITE_CONFIG.hoursDisplay}
                  </p>
                  <p className="text-xs text-[#64748B]">{SITE_CONFIG.sundayStatus}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 card-shadow sm:p-8">
              <div className="mb-6">
                <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                  Online Booking &amp; Enquiry
                </span>
                <h2 className="mt-1 text-2xl font-bold text-[#082B67]">Send Us a Message</h2>
              </div>
              <BookingForm sourcePage="contact-us" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Quick Contact CTA */}
      <section className="bg-[#082B67] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white">Need a Service Quickly?</h2>
            <p className="mt-1 text-sm text-slate-200">
              Call or WhatsApp us right now for fast booking and scheduling support.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={getTelHref()}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 py-3 text-sm whitespace-nowrap text-[#082B67] shadow transition hover:bg-[#ffd451]"
            >
              <PhoneCall className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm whitespace-nowrap text-white shadow transition hover:bg-[#1ebe5b]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 5: Verified Service Areas */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                  Address &amp; Service Availability
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
                  Serving {SITE_CONFIG.primaryArea} Only
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  Operating from <strong className="text-[#082B67]">{SITE_CONFIG.address}</strong>,
                  our maintenance, repair, cleaning, and interior teams are available exclusively
                  across Hyderabad.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E52332]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#64748B] uppercase">Address</p>
                    <p className="mt-0.5 font-[Poppins] text-sm font-bold text-[#082B67]">
                      {SITE_CONFIG.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-[#FFC928]/60 bg-[#FFC928]/20 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#082B67]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#082B67] uppercase">Service Area</p>
                    <p className="mt-0.5 font-[Poppins] text-sm font-bold text-[#082B67]">
                      Hyderabad Only
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Services Quick Links */}
      <section className="border-t border-slate-100 bg-[#F5F7FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#082B67] sm:text-3xl">
              Explore Our 19 Services
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Select any service below to view full details before booking.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {ALL_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs font-semibold text-[#082B67] card-shadow transition hover:-translate-y-0.5 hover:border-[#123F91]/40 sm:text-sm"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                  <ServiceIcon name={svc.iconName} className="h-4 w-4" />
                </span>
                <span className="line-clamp-2">{svc.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Final Booking CTA */}
      <section className="bg-white py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#082B67] px-6 py-9 text-center text-white sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white">Book Your Service Today!</h2>
            <p className="mt-1 text-sm text-slate-200">
              Reliable | Affordable | On Time — {SITE_CONFIG.address} (Hyderabad Only)
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={() => onBookClick('')}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 py-3 text-sm whitespace-nowrap text-[#082B67] transition hover:bg-[#ffd451]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Book a Service</span>
            </button>
            <a
              href={getTelHref()}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm whitespace-nowrap text-[#082B67] transition hover:bg-slate-100"
            >
              <PhoneCall className="h-4 w-4 shrink-0 text-[#E52332]" strokeWidth={2} aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
