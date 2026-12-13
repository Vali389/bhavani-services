import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BadgeIndianRupee,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Factory,
  HeartHandshake,
  Home,
  Landmark,
  MapPin,
  PhoneCall,
  Quote,
  ShieldCheck,
  ThumbsUp,
  UserCheck,
  Wrench,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutCommitmentImg from '../assets/extracted/about-commitment.png'
import homeHeroBg from '../assets/hero-bgs/home-hero-bg.png'
import logoPng from '../assets/logos/bhavani-services-logo.png'
import projDiningImg from '../assets/projects/p-2.jpeg'
import projBedroomPanelImg from '../assets/projects/p-5.jpeg'
import projWardrobeImg from '../assets/projects/p-6.jpeg'
import projCeilingBedImg from '../assets/projects/p-7.jpeg'
import projBathTilesImg from '../assets/projects/p-12.jpeg'
import FAQAccordion from '../components/FAQAccordion'
import SEO from '../components/SEO'
import ServiceCard from '../components/ServiceCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { ALL_SERVICES, SERVICE_CATEGORIES } from '../data/servicesData'
import { getTelHref, getWhatsAppHref, SITE_CONFIG } from '../data/siteConfig'

const SECTORS_SERVED = [
  { icon: Home, label: 'Residential Services' },
  { icon: Building2, label: 'Commercial Services' },
  { icon: Factory, label: 'Industrial Services' },
  { icon: Landmark, label: 'Institutional Services' },
]

const CLIENT_PROMISE_SLIDES = [
  {
    headline: 'Trusted & Punctual Maintenance Across Hyderabad',
    quote:
      'Every technician visit follows a clear inspection, upfront estimate, and tidy on-site execution—so home and office maintenance stays completely stress-free.',
    highlight: 'Reliable Service | Transparent Pricing',
  },
  {
    headline: 'One Team for Small Repairs to Complete Interiors',
    quote:
      'Whether fixing a leaking pipe, servicing an A/C, painting walls, or executing a modular kitchen, our multi-trade specialists coordinate seamlessly under one roof.',
    highlight: '19 Specialized Services | Quality Workmanship',
  },
  {
    headline: 'Safety, Cleanliness & Dedicated Post-Service Support',
    quote:
      'From masking furniture during painting and wall care to verifying electrical safety and testing repairs on-site, customer satisfaction guides every step.',
    highlight: 'On-Time Delivery | Dedicated Support',
  },
]

const TRUST_HIGHLIGHTS = [
  { icon: UserCheck, title: 'Experienced Technicians', desc: 'Trained specialists for every trade.' },
  { icon: Award, title: 'Quality Workmanship', desc: 'Neat finishing & tested components.' },
  { icon: BadgeIndianRupee, title: 'Affordable Pricing', desc: 'Transparent estimates with fair rates.' },
  { icon: Clock, title: 'Quick Response', desc: 'Prompt scheduling & on-time arrival.' },
  { icon: HeartHandshake, title: 'Customer Satisfaction', desc: 'Dedicated support until completion.' },
]

const WHY_CHOOSE_ITEMS = [
  {
    icon: UserCheck,
    title: 'Skilled Technicians',
    desc: 'Competent professionals across electrical, plumbing, AC, woodwork, electronics, and interiors.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Solutions',
    desc: 'Root-cause diagnostics and durable repair methods rather than temporary quick fixes.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Affordable Prices',
    desc: 'Clear scope discussions and sensible service charges tailored to your property needs.',
  },
  {
    icon: Clock,
    title: 'Timely Support',
    desc: 'Respect for your schedule with punctual doorstep visits during operating hours.',
  },
  {
    icon: Wrench,
    title: 'Quality Workmanship',
    desc: 'Careful handling of your home, office, furniture, and appliances with tidy cleanup.',
  },
  {
    icon: ThumbsUp,
    title: 'Customer Satisfaction',
    desc: 'Clear communication from initial booking through post-service verification.',
  },
]

const WORK_STEPS = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Submit Your Requirement',
    desc: 'Choose your service online, call +91 9121555767, or message us on WhatsApp with your issue.',
  },
  {
    step: '02',
    icon: PhoneCall,
    title: 'Get a Service Confirmation',
    desc: 'Our team reviews your requirement, confirms location coverage, and fixes a convenient time slot.',
  },
  {
    step: '03',
    icon: Wrench,
    title: 'Expert Technician Visits',
    desc: 'A skilled technician arrives on time with the right tools to inspect, quote clearly, and work cleanly.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Service Completed',
    desc: 'Work is verified with you on-site, the workspace is left tidy, and payment is settled seamlessly.',
  },
]

const RECENT_PROJECTS = [
  {
    title: 'Dining Hall Interiors, Marble Flooring & Cove Ceiling',
    category: 'Interior Design & Renovation',
    slug: 'interior-design-renovation',
    img: projDiningImg,
  },
  {
    title: 'Custom Wardrobe, Fluted Panelling & Vanity Unit',
    category: 'Carpentry Works',
    slug: 'carpentry-works',
    img: projWardrobeImg,
  },
  {
    title: 'Master Bedroom Cove False Ceiling & LED Lighting',
    category: 'False Ceiling & POP',
    slug: 'gypsum-false-ceiling-pop-works',
    img: projCeilingBedImg,
  },
  {
    title: 'Wooden Door & Wall Panel Craftsmanship',
    category: 'Interior Woodwork',
    slug: 'carpentry-works',
    img: projBedroomPanelImg,
  },
  {
    title: 'Modern Bathroom Tiling & Sanitary Fittings',
    category: 'Flooring & Plumbing',
    slug: 'flooring-tiles-marbles',
    img: projBathTilesImg,
  },
]

const HOME_FAQS = [
  {
    q: 'How do I book a service with Bhavani Services?',
    a: 'You can click "Book a Service" anywhere on our website, submit the Contact Us enquiry form, call +91 9121555767, or send a WhatsApp message to 9390686099.',
  },
  {
    q: 'Which areas do you cover for home and office services?',
    a: 'We are based at BHEL, Hyderabad and provide services exclusively across Hyderabad.',
  },
  {
    q: 'How are service prices decided?',
    a: 'For standard tasks we share clear baseline rates upfront; for repairs, painting, waterproofing, or custom interiors, our technician inspects the site and gives a transparent estimate before starting work.',
  },
  {
    q: 'What are your working hours for technician visits?',
    a: 'We operate Monday to Saturday from 9:00 AM to 7:00 PM (Sunday closed).',
  },
  {
    q: 'What payment methods do you accept after work completion?',
    a: 'You can settle payments conveniently via UPI, bank transfer, or cash once the service is completed and inspected.',
  },
  {
    q: 'Do you handle both residential homes and commercial offices?',
    a: 'Yes! We support apartments, independent houses, offices, retail shops, clinics, and commercial spaces across all 19 service categories.',
  },
]

export default function HomePage({ onBookClick }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [promiseIndex, setPromiseIndex] = useState(0)

  const displayedServices =
    selectedCategory === 'All'
      ? ALL_SERVICES
      : ALL_SERVICES.filter((s) => s.category === selectedCategory)

  const currentPromise = CLIENT_PROMISE_SLIDES[promiseIndex]
  const prevPromise = () =>
    setPromiseIndex((i) => (i === 0 ? CLIENT_PROMISE_SLIDES.length - 1 : i - 1))
  const nextPromise = () =>
    setPromiseIndex((i) => (i === CLIENT_PROMISE_SLIDES.length - 1 ? 0 : i + 1))

  return (
    <>
      <SEO
        title="Home & Office Maintenance Services in Hyderabad"
        description="Bhavani Services is your one-stop solution for electrical, plumbing, AC, painting, carpentry, pest control, interior design, cleaning, TV & computer repairs in Hyderabad."
      />

      {/* Section 1: Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-100 bg-white">
        {/* Desktop / Laptop banner aligned cleanly to max-w-7xl */}
        <div className="relative hidden lg:flex lg:h-[400px] xl:h-[460px] 2xl:h-[520px] lg:items-center">
          <img
            src={homeHeroBg}
            alt="Modern residential interior maintained by Bhavani Services"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-white/55 via-white/30 to-transparent"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="reveal-up max-w-[430px] xl:max-w-[490px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#082B67]/15 bg-white px-3 py-1 font-[Poppins] text-[10px] font-bold tracking-wider text-[#082B67] uppercase shadow-xs xl:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-[#E52332]" aria-hidden="true" />
                Trusted Home &amp; Office Maintenance Partner
              </span>

              <h1 className="mt-3 text-[28px] leading-[1.15] font-extrabold tracking-tight text-[#082B67] xl:text-[36px]">
                Your One-Stop Solution for{' '}
                <span className="text-[#E52332]">Home &amp; Office</span> Maintenance
              </h1>

              <p className="mt-2.5 text-sm leading-relaxed text-[#17243B] xl:text-[15px]">
                Reliable electrical, plumbing, AC, painting, cleaning, TV &amp; computer repairs,
                and interior solutions at your doorstep in{' '}
                <strong className="font-semibold text-[#082B67]">{SITE_CONFIG.primaryArea}</strong>.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <button
                  type="button"
                  onClick={() => onBookClick('')}
                  className="btn-font inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFC928] px-4 py-2.5 text-xs whitespace-nowrap text-[#082B67] shadow-md transition hover:bg-[#ffd451] active:scale-[0.98] xl:px-5 xl:py-3 xl:text-[13px]"
                >
                  <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>Book a Service</span>
                </button>

                <a
                  href="#our-services"
                  className="btn-font inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#082B67]/25 bg-white px-4 py-2.5 text-xs whitespace-nowrap text-[#082B67] transition hover:border-[#082B67] hover:bg-[#F5F7FB] xl:px-5 xl:py-3 xl:text-[13px]"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-font inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs whitespace-nowrap text-white shadow-sm transition hover:bg-[#1ebe5b] xl:px-4 xl:py-3 xl:text-[13px]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-slate-200/80 pt-3.5">
                {SITE_CONFIG.positioning.map((item) => (
                  <div key={item} className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#082B67]" strokeWidth={2} aria-hidden="true" />
                    <span className="font-[Poppins] text-xs font-semibold whitespace-nowrap text-[#082B67]">
                      {item}
                    </span>
                  </div>
                ))}
                <a
                  href={getTelHref()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#082B67] px-3 py-1 font-[Poppins] text-xs font-semibold whitespace-nowrap text-[#FFC928] transition hover:bg-[#123F91]"
                >
                  <PhoneCall className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet stacked hero so banner image never crops awkwardly */}
        <div className="lg:hidden">
          <div className="mx-auto max-w-7xl px-4 pt-8 pb-6 sm:px-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#082B67]/15 bg-[#F5F7FB] px-3 py-1 font-[Poppins] text-[11px] font-bold tracking-wider text-[#082B67] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#E52332]" aria-hidden="true" />
              Trusted Home &amp; Office Maintenance Partner
            </span>

            <h1 className="mt-3 text-2xl leading-tight font-extrabold text-[#082B67] sm:text-3xl">
              Your One-Stop Solution for{' '}
              <span className="text-[#E52332]">Home &amp; Office</span> Maintenance
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
              Reliable electrical, plumbing, AC, painting, cleaning, TV &amp; computer repairs,
              and interior solutions in{' '}
              <strong className="font-semibold text-[#17243B]">{SITE_CONFIG.primaryArea}</strong>.
            </p>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onBookClick('')}
                className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC928] px-5 py-3 text-sm text-[#082B67] shadow-sm"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book a Service</span>
              </button>
              <a
                href="#our-services"
                className="btn-font inline-flex items-center justify-center gap-2 rounded-xl border border-[#082B67]/25 bg-white px-5 py-3 text-sm text-[#082B67]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="w-full overflow-hidden border-t border-slate-100">
            <img
              src={homeHeroBg}
              alt="Modern residential interior maintained by Bhavani Services"
              className="aspect-[3/1] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Navy 4-Sector Strip */}
      <section className="bg-[#082B67] py-4 text-white shadow-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/15 px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {SECTORS_SERVED.map((sector) => {
            const Icon = sector.icon
            return (
              <div
                key={sector.label}
                className="flex items-center justify-center gap-3 px-3 py-2.5"
              >
                <Icon className="h-6 w-6 shrink-0 text-[#FFC928]" aria-hidden="true" />
                <span className="font-[Poppins] text-xs font-semibold tracking-tight text-white sm:text-sm">
                  {sector.label}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 2: Compact Trust Highlights */}
      <section className="border-y border-slate-100 bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F5F7FB]/70 p-3.5 transition hover:border-[#123F91]/25 hover:bg-white hover:card-shadow"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#082B67] text-white">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xs font-bold text-[#082B67] sm:text-sm">{item.title}</h2>
                  <p className="mt-0.5 text-xs leading-snug text-[#64748B]">{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 3: About Bhavani Services */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F5F7FB] p-2 shadow-lg">
              <img
                src={aboutCommitmentImg}
                alt="Modern residential and commercial property maintained by Bhavani Services"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#E52332] uppercase">
              <span className="h-0.5 w-6 bg-[#E52332]" aria-hidden="true" />
              About Bhavani Services
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl lg:text-4xl">
              Dependable Maintenance &amp; Interior Care Under One Roof
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B]">
              Finding separate, trustworthy technicians for electrical faults, plumbing leaks,
              appliance repairs, wall care, and interior upgrades takes unnecessary time and
              effort. Bhavani Services simplifies property upkeep by bringing 19 essential home
              and office services together through one dedicated team.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Our mission is straightforward: deliver reliable, affordable, and on-time
              solutions backed by quality workmanship and transparent communication—so your
              home or workplace stays safe, comfortable, and well-maintained.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/about-us"
                className="btn-font inline-flex items-center gap-2 rounded-xl bg-[#082B67] px-6 py-3 text-sm text-white transition hover:bg-[#123F91]"
              >
                <span>Read More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact-us"
                className="btn-font inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F5F7FB] px-6 py-3 text-sm text-[#082B67] transition hover:border-[#082B67]"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Our Services (All 19) */}
      <section id="our-services" className="bg-[#F5F7FB] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
              Our Services
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl lg:text-4xl">
              Wide Range of Home &amp; Office Maintenance Solutions
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Explore all 19 specialized services designed to keep your residential and
              commercial spaces running smoothly.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`btn-font rounded-full px-4 py-2 text-xs transition sm:text-sm ${selectedCategory === 'All'
                ? 'bg-[#082B67] text-[#FFC928] shadow-sm'
                : 'bg-white text-[#17243B] hover:bg-slate-100'
                }`}
            >
              All Services ({ALL_SERVICES.length})
            </button>
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`btn-font rounded-full px-4 py-2 text-xs transition sm:text-sm ${selectedCategory === cat.name
                  ? 'bg-[#082B67] text-[#FFC928] shadow-sm'
                  : 'bg-white text-[#17243B] hover:bg-slate-100'
                  }`}
              >
                {cat.name} ({cat.slugs.length})
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {displayedServices.map((service) => (
              <ServiceCard key={service.slug} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4B: Recent Work Gallery using supplied project photos */}
      <section className="border-y border-slate-100 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                Our Work Showcase
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#082B67] sm:text-3xl">
                Recent Work
              </h2>
              <div className="mt-1.5 h-1 w-20 rounded-full bg-[#FFC928]" aria-hidden="true" />
              <p className="mt-2.5 text-sm text-[#64748B]">
                A glimpse of interior design, carpentry, false ceiling, flooring, and finishing work.
              </p>
            </div>
            <Link
              to="/our-services"
              className="btn-font inline-flex shrink-0 items-center gap-2 rounded-full border border-[#082B67] bg-white px-5 py-2.5 text-xs text-[#082B67] transition hover:bg-[#082B67] hover:text-white sm:text-sm"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            {/* Featured Large Project Photo */}
            <Link
              to={`/services/${RECENT_PROJECTS[0].slug}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#082B67] card-shadow md:col-span-6"
            >
              <div className="aspect-[4/3] h-full w-full overflow-hidden">
                <img
                  src={RECENT_PROJECTS[0].img}
                  alt={RECENT_PROJECTS[0].title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082B67]/95 via-[#082B67]/65 to-transparent p-5 pt-14 text-white">
                <span className="inline-block rounded-full bg-[#FFC928] px-3 py-0.5 font-[Poppins] text-[11px] font-bold text-[#082B67]">
                  {RECENT_PROJECTS[0].category}
                </span>
                <h3 className="mt-2 font-[Poppins] text-base font-bold text-white sm:text-lg">
                  {RECENT_PROJECTS[0].title}
                </h3>
              </div>
            </Link>

            {/* Right 2x2 Grid */}
            <div className="grid grid-cols-2 gap-4 md:col-span-6">
              {RECENT_PROJECTS.slice(1).map((item) => (
                <Link
                  key={item.title}
                  to={`/services/${item.slug}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#082B67] card-shadow"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082B67]/95 via-[#082B67]/60 to-transparent p-3.5 pt-10 text-white">
                    <span className="inline-block rounded-full bg-[#FFC928] px-2.5 py-0.5 font-[Poppins] text-[10px] font-bold text-[#082B67]">
                      {item.category}
                    </span>
                    <p className="mt-1 line-clamp-2 font-[Poppins] text-xs font-semibold text-white sm:text-[13px]">
                      {item.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Bhavani Services */}
      <section className="bg-[#082B67] py-14 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-wider text-[#FFC928] uppercase">
              Why Choose Us
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Why Choose Bhavani Services?
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Built on everyday trust, honest pricing, and skilled workmanship across every
              service call.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#123F91]/45 p-6 transition hover:border-[#FFC928]/50 hover:bg-[#123F91]/70"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
                    <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 6 & 7: How It Works + Service Areas */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                Simple 4-Step Process
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl lg:text-4xl">
                How It Works
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-4">
              {WORK_STEPS.map((item, idx) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.step}
                    className="relative flex flex-row items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 card-shadow md:flex-col md:items-center md:text-center"
                  >
                    {idx < WORK_STEPS.length - 1 && (
                      <div
                        className="hidden md:block md:absolute md:top-12 md:-right-4 md:z-10 md:text-[#FFC928]"
                        aria-hidden="true"
                      >
                        <ArrowRight className="h-6 w-6" />
                      </div>
                    )}
                    <div className="relative shrink-0">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#082B67] text-white shadow-md">
                        <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="absolute -top-2 -right-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E52332] font-[Poppins] text-[11px] font-bold text-white">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#082B67]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Service Coverage */}
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200/80 bg-white p-6 card-shadow sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-wider text-[#E52332] uppercase">
                Address &amp; Service Availability
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#082B67] sm:text-3xl">
                Serving {SITE_CONFIG.primaryArea} Only
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                Operating from <strong className="text-[#082B67]">{SITE_CONFIG.address}</strong>,
                our technicians provide scheduled doorstep visits exclusively across Hyderabad
                during operating hours ({SITE_CONFIG.hoursDisplay}).
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-[#F5F7FB] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E52332]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#64748B] uppercase">Address</p>
                  <p className="mt-0.5 font-[Poppins] text-sm font-bold text-[#082B67]">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-[#FFC928]/60 bg-[#FFC928]/15 p-4">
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
      </section>

      {/* Section 8: Client Commitment Card (Navy/Yellow UI) + FAQ Accordion */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Navy Client-Focus Card matching reference UI */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFC928] text-[#082B67]">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-2xl font-bold italic text-[#082B67] sm:text-[28px]">
                  Client-First Service Promise
                </h2>
              </div>

              <div className="relative rounded-3xl bg-[#082B67] p-6 text-white shadow-xl sm:p-8">
                <span
                  className="pointer-events-none absolute top-4 left-5 font-serif text-5xl leading-none font-bold text-[#FFC928]/90"
                  aria-hidden="true"
                >
                  “
                </span>

                <div className="flex items-center gap-4 pt-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={prevPromise}
                    aria-label="Previous highlight"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#082B67] shadow transition hover:bg-[#FFC928]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="flex flex-1 flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-3 border-[#FFC928] bg-white p-2 shadow-md">
                      <img
                        src={logoPng}
                        alt="Bhavani Services Logo"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-[Poppins] text-base font-bold text-[#FFC928]">
                        {currentPromise.headline}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                        “{currentPromise.quote}”
                      </p>
                      <p className="mt-2.5 text-xs font-semibold text-[#FFC928]">
                        {currentPromise.highlight}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={nextPromise}
                    aria-label="Next highlight"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#082B67] shadow transition hover:bg-[#FFC928]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  {CLIENT_PROMISE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.headline}
                      type="button"
                      aria-label={`View promise ${idx + 1}`}
                      onClick={() => setPromiseIndex(idx)}
                      className={`h-2.5 rounded-full transition-all ${idx === promiseIndex ? 'w-6 bg-[#FFC928]' : 'w-2.5 bg-white/35'
                        }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Frequently Asked Questions */}
            <div className="lg:col-span-6">
              <FAQAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Final Yellow/Navy/Red CTA Banner matching exact reference colors & design */}
      <section className="relative overflow-hidden border-t border-amber-200 bg-gradient-to-r from-[#FFF7DB] via-[#FFE074] to-[#FFC928]">
        <div
          className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-white/25 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 xl:flex-row lg:px-8 lg:py-7">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="h-24 w-32 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-[#082B67] shadow-lg sm:h-24 sm:w-36">
              <img
                src={aboutCommitmentImg}
                alt="Modern home and commercial building maintained by Bhavani Services"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <div>
                <h2 className="text-2xl leading-tight font-extrabold italic text-[#082B67] sm:text-[26px]">
                  Need a Reliable
                  <br className="hidden sm:block" /> Maintenance Partner?
                </h2>
              </div>

              <div className="hidden h-12 w-px bg-[#082B67]/25 sm:block" aria-hidden="true" />

              <p className="max-w-[230px] text-sm font-semibold text-[#17243B]">
                From small repairs to complete interiors – We do it all!
              </p>
            </div>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onBookClick('')}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#E52332] px-5 py-3 text-sm whitespace-nowrap text-white shadow-lg transition hover:bg-[#c91c2a] active:scale-[0.98]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>Book a Service Now</span>
            </button>

            <a
              href={getTelHref()}
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#082B67] px-5 py-3 text-sm whitespace-nowrap text-white shadow transition hover:bg-[#123F91]"
            >
              <PhoneCall className="h-4 w-4 shrink-0 text-[#FFC928]" strokeWidth={2} aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-font inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm whitespace-nowrap text-white shadow transition hover:bg-[#1ebe5b]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
