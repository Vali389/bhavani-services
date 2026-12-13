import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import CTABanner from '../components/CTABanner'
import FAQAccordion from '../components/FAQAccordion'
import SEO from '../components/SEO'
import ServiceIcon from '../components/ServiceIcon'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { getServicesByCategory } from '../data/servicesData'
import { getTelHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'

function SpecialSection({ section }) {
  if (!section) return null

  if (section.type === 'brands') {
    return (
      <section className="border-y border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-8">
            <div className="max-w-3xl">
              <h2 className="text-xl font-bold text-[#082B67] sm:text-2xl">{section.title}</h2>
              <p className="mt-2 text-sm text-[#64748B]">{section.subtitle}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {section.items.map((brand) => (
                <span
                  key={brand}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-[Poppins] text-sm font-bold text-[#082B67] shadow-xs"
                >
                  {brand}
                </span>
              ))}
            </div>
            {section.note && (
              <p className="mt-4 text-xs text-[#64748B]">{section.note}</p>
            )}
          </div>
        </div>
      </section>
    )
  }

  if (section.type === 'safety') {
    return (
      <section className="border-y border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#FFC928]/50 bg-[#FFC928]/10 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-[#082B67]" aria-hidden="true" />
              <div>
                <h2 className="text-xl font-bold text-[#082B67] sm:text-2xl">{section.title}</h2>
                <p className="mt-1.5 text-sm text-[#17243B]">{section.subtitle}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {section.items.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white p-5 shadow-xs">
                  <h3 className="text-base font-bold text-[#082B67]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (section.type === 'diagnostics') {
    return (
      <section className="border-y border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <h2 className="text-2xl font-bold text-[#082B67] sm:text-[28px]">{section.title}</h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">{section.subtitle}</p>
          </div>
            <div className="grid gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <div
                  key={item.symptom}
                  className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6"
                >
                  <h3 className="font-[Poppins] text-lg font-bold leading-snug text-[#082B67]">
                    {item.symptom}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.check}</p>
                </div>
              ))}
            </div>
        </div>
      </section>
    )
  }

  // 'stages', 'layouts', or 'scrap'
  return (
    <section className="border-y border-slate-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-3xl">
          <h2 className="text-2xl font-bold text-[#082B67] sm:text-[28px]">{section.title}</h2>
          <p className="mt-2 text-sm text-[#64748B] sm:text-base">{section.subtitle}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {section.items.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#082B67] font-[Poppins] text-xs font-bold text-[#FFC928]">
                {item.step || `0${idx + 1}`}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#082B67]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ServiceDetailPage({ service, onBookClick }) {
  const relatedServices = getServicesByCategory(service.category)
    .filter((s) => s.slug !== service.slug)
    .slice(0, 4)

  const serviceProcess = [
    {
      step: '01',
      icon: PhoneCall,
      title: 'Contact Our Team',
      desc: `Reach us by phone, WhatsApp, or online booking for ${service.title.toLowerCase()}.`,
    },
    {
      step: '02',
      icon: MessageSquare,
      title: 'Discuss Your Requirement',
      desc: 'Share your property type, location, and problem or installation details.',
    },
    {
      step: '03',
      icon: ClipboardCheck,
      title: 'Schedule Service Visit',
      desc: 'We confirm an appointment slot during working hours that suits you.',
    },
    {
      step: '04',
      icon: Wrench,
      title: 'Complete the Work',
      desc: 'Our technician inspects, shares clear pricing, and completes the work cleanly.',
    },
  ]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneDisplay,
      areaServed: SITE_CONFIG.serviceLocations,
    },
  }

  return (
    <>
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        schema={schema}
      />

      {/* Section 1: Service Hero */}
      <section className="relative overflow-hidden border-b-4 border-[#FFC928] bg-[#082B67] py-12 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-300"
            >
              <Link to="/" className="hover:text-[#FFC928]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link to="/our-services" className="hover:text-[#FFC928]">
                Our Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-semibold text-[#FFC928]">{service.title}</span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#FFC928]">
              <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
              <span>{service.category}</span>
            </span>

            <h1 className="mt-3 border-l-4 border-[#FFC928] pl-4 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-[40px]">
              {service.heroHeading}
            </h1>
            <p className="mt-3 text-base font-medium text-[#FFC928] sm:text-lg">
              {service.heroSubheading}
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {service.heroIntro}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onBookClick(service.title)}
                className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 py-3.5 text-sm whitespace-nowrap text-[#082B67] shadow-lg transition hover:bg-[#ffd451] active:scale-[0.98]"
              >
                <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span>Book This Service</span>
              </button>

              <a
                href={getTelHref()}
                className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm whitespace-nowrap text-[#082B67] transition hover:bg-slate-100"
              >
                <PhoneCall className="h-4 w-4 shrink-0 text-[#E52332]" strokeWidth={2} aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={getWhatsAppHref(
                  `Hello Bhavani Services, I want to enquire about ${service.title}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm whitespace-nowrap text-white transition hover:bg-[#1ebe5b]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border-4 border-[#FFC928]/80 bg-white/5 shadow-2xl">
              <img
                src={service.images.hero}
                alt={`${service.title} technician at work for Bhavani Services`}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Service Introduction + Trust Highlights */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F5F7FB] p-2 shadow-lg">
                <img
                  src={service.images.intro}
                  alt={`${service.title} residential and commercial work`}
                  className="aspect-[16/11] w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#E52332] uppercase">
                <span className="h-0.5 w-6 bg-[#E52332]" aria-hidden="true" />
                {service.title}
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
                {service.introHeading}
              </h2>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-[#64748B]">
                {service.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {/* Section 3: Four Service-Specific Trust Highlights */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.trustHighlights.map((th) => (
                  <div
                    key={th.title}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FB] p-3.5"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#082B67]">{th.title}</h3>
                      <p className="mt-0.5 text-xs text-[#64748B]">{th.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Services Include (10 exact offerings - clean 2-column horizontal cards) */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
              Detailed Scope
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
              Our {service.shortName} Services Include
            </h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">
              Comprehensive solutions tailored for homes, apartments, offices, and commercial properties.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {service.offerings.map((item, idx) => (
              <div
                key={item.title}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 card-shadow transition hover:-translate-y-0.5 hover:border-[#FFC928] hover:card-shadow-hover"
              >
                <span
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white transition group-hover:bg-[#FFC928] group-hover:text-[#082B67]"
                  aria-hidden="true"
                >
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[Poppins] text-base font-bold text-[#082B67]">
                      {item.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[#F5F7FB] px-2.5 py-0.5 font-[Poppins] text-xs font-bold text-[#123F91]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Service-Specific Section (Brands / Safety / Stages / Diagnostics / Scrap) */}
      <SpecialSection section={service.specialSection} />

      {/* Section 5: How Our Service Works */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
              Step-by-Step Process
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
              How Our Service Works
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceProcess.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB]/70 p-6 text-center"
                >
                  <div className="relative mx-auto inline-flex">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#082B67] text-white">
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E52332] font-[Poppins] text-[10px] font-bold text-white">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#082B67]">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-[#64748B]">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Bhavani Services for this service */}
      <section className="bg-[#082B67] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-wider text-[#FFC928] uppercase">
              Service Advantage
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Why Choose Bhavani Services for {service.shortName}?
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.whyChoose.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-white/10 bg-[#123F91]/50 p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-base font-bold text-white">{feat.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Practical Service Benefits */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#E52332] uppercase">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Practical Value
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
                Benefits of Professional {service.shortName}
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Trained execution saves time, prevents recurring issues, and protects your
                home or workplace investment.
              </p>
              <button
                type="button"
                onClick={() => onBookClick(service.title)}
                className="btn-font mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3 text-sm text-[#082B67] shadow-sm transition hover:bg-[#ffd451]"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book {service.shortName}</span>
              </button>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-4"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFC928]/25 text-[#082B67]">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-[#17243B]">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Service Examples (Explicitly Labelled Illustrative Examples) */}
      <section className="border-t border-slate-100 bg-[#F5F7FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                Illustrative Examples
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#082B67] sm:text-[28px]">
                {service.shortName} Applications
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">
              Illustrative visuals representing the types of work we undertake.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {service.images.examples.map((ex) => (
              <div
                key={ex.caption}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-shadow"
              >
                <img
                  src={ex.src}
                  alt={ex.caption}
                  loading="lazy"
                  className="aspect-[21/9] w-full object-cover"
                />
                <div className="px-4 py-3.5">
                  <p className="font-[Poppins] text-base font-bold text-[#082B67]">
                    {ex.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Service-Specific FAQs */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FAQAccordion
            items={service.faqs}
            title={`${service.shortName} – Frequently Asked Questions`}
          />
        </div>
      </section>

      {/* Related Services Internal Links */}
      {relatedServices.length > 0 && (
        <section className="border-t border-slate-100 bg-[#F5F7FB] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#082B67] sm:text-2xl">
                Related {service.category} Services
              </h2>
              <Link
                to="/our-services"
                className="inline-flex items-center gap-1 font-[Poppins] text-xs font-semibold text-[#E52332] hover:underline sm:text-sm"
              >
                <span>All 19 Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 card-shadow transition hover:-translate-y-0.5 hover:border-[#123F91]/40"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                    <ServiceIcon name={rel.iconName} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#082B67]">{rel.title}</h3>
                    <span className="text-xs font-semibold text-[#E52332]">View Service →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 11: Service-Specific Final CTA */}
      <CTABanner
        heading={service.ctaBannerTitle}
        subtext={service.ctaBannerText}
        serviceName={service.title}
        onBookClick={() => onBookClick(service.title)}
      />
    </>
  )
}
