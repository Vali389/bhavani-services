import { ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ALL_SERVICES } from '../data/servicesData'
import { getMailtoHref, getTelHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'
import BrandLogo from './BrandLogo'
import WhatsAppIcon from './WhatsAppIcon'

export default function Footer() {
  const col1Services = ALL_SERVICES.slice(0, 10)
  const col2Services = ALL_SERVICES.slice(10)

  return (
    <footer className="bg-[#082B67] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Company Info */}
          <div className="lg:col-span-3">
            <BrandLogo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.tagline}. Delivering dependable repairs, installations, cleaning,
              and interior solutions for homes and commercial spaces.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SITE_CONFIG.positioning.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#FFC928]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[Poppins] text-base font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about-us' },
                { label: 'Our Services', to: '/our-services' },
                { label: 'Contact Us', to: '/contact-us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-[#FFC928]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: All 19 Services */}
          <div className="lg:col-span-4">
            <h3 className="font-[Poppins] text-base font-semibold text-white">Our Services</h3>
            <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
              <ul className="space-y-2 text-xs sm:text-[13px]">
                {col1Services.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1 text-slate-300 transition hover:text-[#FFC928]"
                    >
                      <ChevronRight className="h-3 w-3 shrink-0 text-[#FFC928]" aria-hidden="true" />
                      <span>{svc.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 text-xs sm:text-[13px]">
                {col2Services.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-1 text-slate-300 transition hover:text-[#FFC928]"
                    >
                      <ChevronRight className="h-3 w-3 shrink-0 text-[#FFC928]" aria-hidden="true" />
                      <span>{svc.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-[Poppins] text-base font-semibold text-white">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={getTelHref()}
                  className="inline-flex items-center gap-2.5 text-slate-200 transition hover:text-[#FFC928]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFC928]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>

              <li>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition hover:text-[#FFC928]"
                >
                  <WhatsAppIcon className="h-8 w-8 shrink-0" badge />
                  <span>{SITE_CONFIG.whatsappDisplay} (WhatsApp)</span>
                </a>
              </li>

              <li>
                <a
                  href={getMailtoHref()}
                  className="inline-flex items-center gap-2.5 break-all text-slate-200 transition hover:text-[#FFC928]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFC928]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>

              <li className="flex items-start gap-2.5 text-slate-300">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFC928]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  {SITE_CONFIG.address}
                  <br />
                  <span className="text-xs text-slate-400">Services available in Hyderabad only</span>
                </span>
              </li>

              <li className="flex items-start gap-2.5 text-slate-300">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FFC928]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  {SITE_CONFIG.hoursDisplay}
                  <br />
                  <span className="text-xs text-slate-400">{SITE_CONFIG.sundayStatus}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#061F4D]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-300 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="transition hover:text-[#FFC928]">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-slate-500">
              |
            </span>
            <Link to="/terms-and-conditions" className="transition hover:text-[#FFC928]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
