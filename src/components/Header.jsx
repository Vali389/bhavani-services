import { useEffect, useRef, useState } from 'react'
import {
  CalendarCheck,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { getServicesByCategory, SERVICE_CATEGORIES } from '../data/servicesData'
import { getMailtoHref, getTelHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'
import BrandLogo from './BrandLogo'
import ServiceIcon from './ServiceIcon'
import WhatsAppIcon from './WhatsAppIcon'

export default function Header({ onBookClick }) {
  const [dropdownPath, setDropdownPath] = useState(null)
  const [mobilePath, setMobilePath] = useState(null)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()

  const dropdownOpen = dropdownPath === location.pathname
  const mobileOpen = mobilePath === location.pathname

  const setDropdownOpen = (next) => {
    const resolved = typeof next === 'function' ? next(dropdownOpen) : next
    setDropdownPath(resolved ? location.pathname : null)
  }

  const setMobileOpen = (next) => {
    const resolved = typeof next === 'function' ? next(mobileOpen) : next
    setMobilePath(resolved ? location.pathname : null)
  }

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownPath(null)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const isServicesActive =
    location.pathname === '/our-services' || location.pathname.startsWith('/services/')

  const navLinkClass = ({ isActive }) =>
    `relative py-2 font-[Poppins] text-sm font-semibold transition-colors ${
      isActive
        ? 'text-[#E52332] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-[#E52332]'
        : 'text-[#17243B] hover:text-[#082B67]'
    }`

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Information Bar */}
      <div className="bg-[#082B67] text-xs text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" />
              <span>{SITE_CONFIG.address}</span>
            </span>

            <a
              href={getTelHref()}
              className="inline-flex items-center gap-1.5 font-medium transition hover:text-[#FFC928]"
            >
              <Phone className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium transition hover:text-[#FFC928]"
            >
              <WhatsAppIcon className="h-4 w-4" badge />
              <span>{SITE_CONFIG.whatsappDisplay}</span>
            </a>

            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" />
              <span>{SITE_CONFIG.hoursDisplay}</span>
            </span>
          </div>

          <a
            href={getMailtoHref()}
            className="hidden items-center gap-1.5 text-slate-200 transition hover:text-[#FFC928] sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-[#FFC928]" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <BrandLogo variant="light" />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about-us" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Our Services Mega Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`relative inline-flex items-center gap-1 py-2 font-[Poppins] text-sm font-semibold transition-colors ${
                  isServicesActive
                    ? 'text-[#E52332] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-[#E52332]'
                    : 'text-[#17243B] hover:text-[#082B67]'
                }`}
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full right-0 w-[760px] max-w-[92vw] pt-2">
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl">
                    <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <p className="font-[Poppins] text-sm font-bold text-[#082B67]">
                          All 19 Home &amp; Office Services
                        </p>
                        <p className="text-xs text-[#64748B]">
                          Select any service to view detailed offerings &amp; book
                        </p>
                      </div>
                      <Link
                        to="/our-services"
                        className="btn-font rounded-lg bg-[#F5F7FB] px-3 py-1.5 text-xs text-[#082B67] transition hover:bg-[#082B67] hover:text-white"
                      >
                        View Service Catalogue →
                      </Link>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                      {/* Column 1: Home Maintenance */}
                      <div>
                        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#E52332] uppercase">
                          Home Maintenance
                        </h3>
                        <ul className="space-y-1">
                          {getServicesByCategory('Home Maintenance').map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                to={`/services/${svc.slug}`}
                                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-[#17243B] transition hover:bg-[#F5F7FB] hover:text-[#082B67]"
                              >
                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#123F91]/10 text-[#082B67]">
                                  <ServiceIcon name={svc.iconName} className="h-3.5 w-3.5" />
                                </span>
                                <span>{svc.shortName}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Column 2: Interior & Renovation */}
                      <div>
                        <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#E52332] uppercase">
                          Interior &amp; Renovation
                        </h3>
                        <ul className="space-y-1">
                          {getServicesByCategory('Interior & Renovation').map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                to={`/services/${svc.slug}`}
                                className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-[#17243B] transition hover:bg-[#F5F7FB] hover:text-[#082B67]"
                              >
                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#123F91]/10 text-[#082B67]">
                                  <ServiceIcon name={svc.iconName} className="h-3.5 w-3.5" />
                                </span>
                                <span>{svc.shortName}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Column 3: Repairs & Technical + Other Services */}
                      <div className="space-y-4">
                        <div>
                          <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#E52332] uppercase">
                            Repairs &amp; Technical Services
                          </h3>
                          <ul className="space-y-1">
                            {getServicesByCategory('Repairs & Technical Services').map((svc) => (
                              <li key={svc.slug}>
                                <Link
                                  to={`/services/${svc.slug}`}
                                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-[#17243B] transition hover:bg-[#F5F7FB] hover:text-[#082B67]"
                                >
                                  <ServiceIcon
                                    name={svc.iconName}
                                    className="h-3.5 w-3.5 shrink-0"
                                    color={svc.accentColor}
                                  />
                                  <span>{svc.shortName}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="mb-2.5 text-xs font-bold tracking-wider text-[#E52332] uppercase">
                            Other Services
                          </h3>
                          <ul className="space-y-1">
                            {getServicesByCategory('Other Services').map((svc) => (
                              <li key={svc.slug}>
                                <Link
                                  to={`/services/${svc.slug}`}
                                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-[#17243B] transition hover:bg-[#F5F7FB] hover:text-[#082B67]"
                                >
                                  <ServiceIcon
                                    name={svc.iconName}
                                    className="h-3.5 w-3.5 shrink-0"
                                    color={svc.accentColor}
                                  />
                                  <span>{svc.shortName}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/contact-us" className={navLinkClass}>
              Contact Us
            </NavLink>

            <button
              type="button"
              onClick={() => onBookClick('')}
              className="btn-font inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm text-[#082B67] shadow-sm transition hover:bg-[#ffd451] active:scale-[0.98]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book a Service</span>
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Bhavani Services"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/10"
            >
              <WhatsAppIcon className="h-6 w-6" badge />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#082B67]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-b border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="space-y-1" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `block rounded-xl px-3.5 py-2.5 font-[Poppins] text-sm font-semibold ${
                  isActive ? 'bg-[#082B67] text-white' : 'text-[#17243B] hover:bg-[#F5F7FB]'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about-us"
              className={({ isActive }) =>
                `block rounded-xl px-3.5 py-2.5 font-[Poppins] text-sm font-semibold ${
                  isActive ? 'bg-[#082B67] text-white' : 'text-[#17243B] hover:bg-[#F5F7FB]'
                }`
              }
            >
              About Us
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                aria-expanded={mobileServicesOpen}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 font-[Poppins] text-sm font-semibold ${
                  isServicesActive ? 'bg-[#082B67]/10 text-[#082B67]' : 'text-[#17243B]'
                }`}
              >
                <span>Our Services (19)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 space-y-3 rounded-xl bg-[#F5F7FB] p-3">
                  <Link
                    to="/our-services"
                    className="block rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#E52332]"
                  >
                    View All Services Catalogue →
                  </Link>

                  {SERVICE_CATEGORIES.map((cat) => (
                    <div key={cat.name}>
                      <p className="px-2 pb-1 text-[11px] font-bold tracking-wider text-[#082B67] uppercase">
                        {cat.name}
                      </p>
                      <div className="space-y-0.5">
                        {getServicesByCategory(cat.name).map((svc) => (
                          <Link
                            key={svc.slug}
                            to={`/services/${svc.slug}`}
                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-[#17243B] hover:bg-white"
                          >
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#123F91]/10 text-[#082B67]">
                              <ServiceIcon name={svc.iconName} className="h-3.5 w-3.5" />
                            </span>
                            <span>{svc.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/contact-us"
              className={({ isActive }) =>
                `block rounded-xl px-3.5 py-2.5 font-[Poppins] text-sm font-semibold ${
                  isActive ? 'bg-[#082B67] text-white' : 'text-[#17243B] hover:bg-[#F5F7FB]'
                }`
              }
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onBookClick('')
              }}
              className="btn-font flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-4 py-3 text-sm text-[#082B67]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Book a Service</span>
            </button>

            <a
              href={getTelHref()}
              className="btn-font flex w-full items-center justify-center gap-2 rounded-xl bg-[#082B67] px-4 py-3 text-sm text-white"
            >
              <Phone className="h-4 w-4 text-[#FFC928]" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
