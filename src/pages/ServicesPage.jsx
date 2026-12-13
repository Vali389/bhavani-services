import {
  Award,
  BadgeIndianRupee,
  ChevronRight,
  Clock,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import servicesHeroBg from '../assets/hero-bgs/services-hero-bg.png'
import CTABanner from '../components/CTABanner'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import { getServicesByCategory, SERVICE_CATEGORIES } from '../data/servicesData'

const PROMISES = [
  {
    icon: ShieldCheck,
    title: 'Reliability',
    desc: 'Trained technicians following proper diagnostics and safe work methods.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Affordability',
    desc: 'Clear estimates and fair rates without unexpected add-ons.',
  },
  {
    icon: Clock,
    title: 'Timely Service',
    desc: 'Punctual scheduled visits and disciplined project timelines.',
  },
  {
    icon: Award,
    title: 'Quality Workmanship',
    desc: 'Clean execution, compatible parts, and attentive finishing.',
  },
]

export default function ServicesPage({ onBookClick }) {
  return (
    <>
      <SEO
        title="Our Services | All 19 Home & Office Maintenance Solutions"
        description="Explore all 19 Bhavani Services offerings across Home Maintenance, Repairs & Technical Services, Interior & Renovation, Pest Control, and Scrap Collection."
      />

      {/* Section 1: Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        <div className="relative hidden lg:flex lg:h-[370px] xl:h-[420px] 2xl:h-[470px] lg:items-center">
          <img
            src={servicesHeroBg}
            alt="Bhavani Services technicians performing electrical, plumbing, AC, painting, pest control, and carpentry work"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-white/40 via-white/20 to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-[420px] xl:max-w-[480px]">
              <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-[#64748B]">
                <Link to="/" className="font-medium hover:text-[#082B67]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-semibold text-[#E52332]">Our Services</span>
              </nav>

              <h1 className="text-3xl font-extrabold text-[#082B67] lg:text-[42px]">
                Our Professional <span className="text-[#E52332]">Services</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#17243B] lg:text-base">
                Complete home and office maintenance, repair, sales, deep cleaning, and interior
                renovation services under one roof.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookClick('')}
                  className="btn-font inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm text-[#082B67] shadow-sm transition hover:bg-[#ffd451]"
                >
                  <span>Book a Service</span>
                </button>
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
              <span className="font-semibold text-[#E52332]">Our Services</span>
            </nav>
            <h1 className="text-2xl font-extrabold text-[#082B67] sm:text-3xl">
              Our Professional <span className="text-[#E52332]">Services</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Complete home and office maintenance, repair, sales, deep cleaning, and interior
              renovation services under one roof.
            </p>
          </div>
          <img
            src={servicesHeroBg}
            alt="Bhavani Services technicians performing electrical, plumbing, AC, painting, pest control, and carpentry work"
            className="aspect-[3/1] w-full object-cover object-center"
          />
        </div>
      </section>

      {/* Section 2: Service Introduction */}
      <section className="border-b border-slate-100 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
            One-Stop Convenience
          </span>
          <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
            19 Specialized Services Organized for Every Property Need
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            Whether you need an urgent repair today or are planning a complete home or office
            upgrade, select any service below to explore detailed offerings, process steps,
            and FAQs.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <a
                key={cat.name}
                href={`#${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="rounded-full border border-slate-200 bg-[#F5F7FB] px-4 py-2 font-[Poppins] text-xs font-semibold text-[#082B67] transition hover:border-[#082B67] hover:bg-[#082B67] hover:text-white"
              >
                {cat.name} ({cat.slugs.length})
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Categorized Service Grid */}
      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {SERVICE_CATEGORIES.map((category) => {
            const items = getServicesByCategory(category.name)
            const sectionId = category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
            return (
              <div key={category.name} id={sectionId} className="scroll-mt-32">
                <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                      {items.length} Services
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-[#082B67] sm:text-[28px]">
                      {category.name}
                    </h2>
                    <p className="mt-1 text-sm text-[#64748B]">{category.description}</p>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {items.map((svc) => (
                    <ServiceCard key={svc.slug} service={svc} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 4: Our Service Promise */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
              Our Commitment
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
              Our Service Promise
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((p) => {
              const Icon = p.icon
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-6 text-center"
                >
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#082B67] text-white">
                    <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#082B67]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#64748B]">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Booking CTA */}
      <CTABanner
        heading="Select a Service or Discuss Your Requirement"
        subtext="Not sure which service fits your repair or renovation? Our team is happy to guide you."
        onBookClick={() => onBookClick('')}
      />
    </>
  )
}
