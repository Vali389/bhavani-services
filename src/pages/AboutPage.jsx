import {
  Award,
  BadgeIndianRupee,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Target,
  UserCheck,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutCommitmentImg from '../assets/extracted/about-commitment.png'
import aboutHeroBg from '../assets/hero-bgs/about-hero-bg.png'
import bhavaniImage from '../assets/hero-bgs/bhavani-image.png'
import SEO from '../components/SEO'
import { SITE_CONFIG } from '../data/siteConfig'

const CORE_VALUES = [
  { title: 'Trust', desc: 'Honest recommendations and respectful care inside your home or office.' },
  { title: 'Reliability', desc: 'Consistent service quality and dependable follow-through on every visit.' },
  { title: 'Quality', desc: 'Skilled execution, durable materials, and clean finishing standards.' },
  { title: 'Transparency', desc: 'Upfront scope clarity and straightforward estimates before starting.' },
  { title: 'Affordability', desc: 'Practical, value-focused pricing without compromising workmanship.' },
  { title: 'Customer Satisfaction', desc: 'Listening closely to your needs and verifying results with you.' },
]

const WHY_CHOOSE = [
  { icon: UserCheck, title: 'Skilled Multi-Trade Team', desc: 'Specialists covering 19 maintenance, repair, cleaning, and interior services.' },
  { icon: ShieldCheck, title: 'Reliable Solutions', desc: 'Focused on diagnosing root problems so issues do not keep returning.' },
  { icon: BadgeIndianRupee, title: 'Transparent Pricing', desc: 'Clear labour and material discussions with no hidden surprises.' },
  { icon: Clock, title: 'Timely Visits', desc: 'Respecting your work and family schedule with punctual appointments.' },
  { icon: Wrench, title: 'Clean Execution', desc: 'Careful handling of walls, floors, furniture, and appliances.' },
  { icon: HeartHandshake, title: 'Dedicated Support', desc: 'Accessible by phone and WhatsApp before, during, and after service.' },
]

export default function AboutPage({ onBookClick }) {
  return (
    <>
      <SEO
        title="About Us | Home & Office Maintenance Partner"
        description="Learn about Bhavani Services—based in BHEL, Hyderabad, offering reliable, affordable, and on-time home & office maintenance, repairs, and interior solutions in Hyderabad."
      />

      {/* Section 1: About Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-white">
        {/* Desktop / Laptop full-bleed banner aligned to max-w-7xl */}
        <div className="relative hidden lg:flex lg:h-[370px] xl:h-[420px] 2xl:h-[470px] lg:items-center">
          <img
            src={aboutHeroBg}
            alt="Modern commercial and residential building maintained by Bhavani Services"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[50%] bg-gradient-to-r from-white/40 via-white/20 to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-[440px] xl:max-w-lg">
              <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-[#64748B]">
                <Link to="/" className="font-medium hover:text-[#082B67]">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-semibold text-[#E52332]">About Us</span>
              </nav>

              <h1 className="text-3xl font-extrabold text-[#082B67] lg:text-[42px]">
                About <span className="text-[#E52332]">Bhavani Services</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#17243B] lg:text-base">
                Your trusted partner for complete home and office maintenance, repairs, cleaning,
                and interior solutions across {SITE_CONFIG.primaryArea}.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookClick('')}
                  className="btn-font inline-flex items-center gap-2 rounded-xl bg-[#FFC928] px-5 py-2.5 text-sm text-[#082B67] shadow-sm transition hover:bg-[#ffd451]"
                >
                  <CalendarCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Book a Service</span>
                </button>
                <Link
                  to="/our-services"
                  className="btn-font inline-flex items-center gap-1.5 rounded-xl border border-[#082B67]/25 bg-white px-5 py-2.5 text-sm text-[#082B67] transition hover:border-[#082B67]"
                >
                  <span>Explore Services</span>
                </Link>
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
              <span className="font-semibold text-[#E52332]">About Us</span>
            </nav>
            <h1 className="text-2xl font-extrabold text-[#082B67] sm:text-3xl">
              About <span className="text-[#E52332]">Bhavani Services</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Your trusted partner for complete home and office maintenance, repairs, cleaning,
              and interior solutions across {SITE_CONFIG.primaryArea}.
            </p>
          </div>
          <img
            src={aboutHeroBg}
            alt="Modern commercial and residential building maintained by Bhavani Services"
            className="aspect-[3/1] w-full object-cover object-center"
          />
        </div>
      </section>

      {/* Section 2: Who We Are */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F5F7FB] p-2.5 shadow-lg">
              <img
                src={bhavaniImage}
                alt="Bhavani — B.Ed., 6 years of experience, leading Bhavani Services"
                className="aspect-[4/4] w-full rounded-2xl object-cover object-top"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3.5 pb-1.5">
                <div>
                  <h3 className="font-[Poppins] text-lg font-bold text-[#082B67]">Bhavani</h3>
                  <p className="text-xs font-medium text-[#64748B]">
                    {SITE_CONFIG.brandName} • {SITE_CONFIG.address}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-[#082B67] px-3 py-1 font-[Poppins] text-xs font-semibold text-white">
                    B.Ed.
                  </span>
                  <span className="rounded-full bg-[#FFC928] px-3 py-1 font-[Poppins] text-xs font-bold text-[#082B67]">
                    6 Years Experience
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
              Who We Are
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
              Led by Bhavani — Dedicated to Dependable Home &amp; Office Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Led by <strong className="font-semibold text-[#082B67]">Bhavani</strong> (
              <strong className="font-semibold text-[#082B67]">B.Ed.</strong>, with{' '}
              <strong className="font-semibold text-[#082B67]">6 years of experience</strong>),{' '}
              {SITE_CONFIG.brandName} brings together skilled technicians across essential
              maintenance trades, electronics &amp; appliance servicing, deep cleaning, and full
              interior renovation. Instead of coordinating separate contractors for every small or
              large requirement, homeowners and businesses can rely on one accountable service
              partner.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              We serve apartment residents, independent homeowners, corporate offices, retail
              showrooms, clinics, and commercial spaces throughout {SITE_CONFIG.primaryArea}—delivering
              everything from routine switch and tap repairs to turnkey modular kitchens,
              waterproofing, painting, and flooring.
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                  <GraduationCap className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] uppercase">Qualification</p>
                  <p className="font-[Poppins] text-base font-bold text-[#082B67]">B.Ed.</p>
                </div>
              </div>
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#FFC928]/60 bg-[#FFC928]/15 p-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
                  <Briefcase className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#64748B] uppercase">Experience</p>
                  <p className="font-[Poppins] text-base font-bold text-[#082B67]">6 Years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Story */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
            Our Purpose
          </span>
          <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
            Built Around Practical, Dependable Property Care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64748B]">
            Homeowners and business managers often face delayed callbacks, unclear pricing,
            and uneven workmanship when arranging repairs or renovations. Bhavani Services was
            created to make reliable maintenance easy to access—combining courteous
            communication, trained technicians, and transparent service standards under one roof.
          </p>
        </div>
      </section>

      {/* Section 4: Mission & Vision */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-[#F5F7FB] p-8 card-shadow">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#082B67] text-white">
              <Target className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-[#082B67]">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-[#17243B]">
              Provide reliable, affordable and timely home and office maintenance solutions.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-[#082B67] p-8 text-white card-shadow">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
              <Eye className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-white">Our Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Become a trusted service partner known for quality workmanship and customer
              satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Core Values */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
              What Guides Us
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
              Our Core Values
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 card-shadow"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFC928]/25 text-[#082B67]">
                    <CheckCircle2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[#082B67]">{val.title}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Us */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                The Bhavani Difference
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
                Why Choose Us?
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {WHY_CHOOSE.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-[#F5F7FB]/80 p-5"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-[#082B67]">{item.title}</h3>
                        <p className="mt-1 text-sm text-[#64748B]">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <img
                  src={aboutCommitmentImg}
                  alt="Modern residential and commercial building cared for by Bhavani Services"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Our Commitment */}
      <section className="bg-[#082B67] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Our Commitment</h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Every service call is backed by four core promises.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Award, title: 'Professional Service', desc: 'Courteous technicians and organized execution.' },
              { icon: Clock, title: 'Timely Response', desc: 'Prompt scheduling and punctual site visits.' },
              { icon: Wrench, title: 'Quality Workmanship', desc: 'Thorough checks and neat, durable finishing.' },
              { icon: HeartHandshake, title: 'Customer-Focused Support', desc: 'Responsive assistance before and after completion.' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-[#123F91]/50 p-6 text-center"
                >
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
                    <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-200">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 8: CTA */}
      <section className="bg-[#F5F7FB] py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-white px-6 py-10 text-center card-shadow sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h2 className="text-2xl font-bold text-[#082B67] sm:text-3xl">
              Let Us Take Care of Your Home &amp; Office.
            </h2>
            <p className="mt-2 text-sm text-[#64748B] sm:text-base">
              Reach out today for reliable maintenance, repairs, or interior upgrades.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              to="/contact-us"
              className="btn-font inline-flex items-center justify-center rounded-xl border border-[#082B67] px-6 py-3 text-sm whitespace-nowrap text-[#082B67] transition hover:bg-[#082B67] hover:text-white"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => onBookClick('')}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-6 py-3 text-sm whitespace-nowrap text-[#082B67] shadow-sm transition hover:bg-[#ffd451]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Book a Service</span>
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
