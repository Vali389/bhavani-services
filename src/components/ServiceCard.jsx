import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ServiceIcon from './ServiceIcon'

export default function ServiceCard({ service, compact = false }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white card-shadow transition-all duration-200 hover:-translate-y-1 hover:border-[#123F91]/30 hover:card-shadow-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FB]">
        <img
          src={service.images.intro}
          alt={`${service.title} by Bhavani Services`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#082B67] text-white shadow-md ring-2 ring-white"
          aria-hidden="true"
        >
          <ServiceIcon name={service.iconName} className="h-5 w-5" />
        </span>
      </div>

      <div
        className={`flex flex-1 flex-col justify-between ${
          compact ? 'p-4' : 'p-5'
        } border-b-[3px] transition-colors`}
        style={{ borderBottomColor: service.accentColor }}
      >
        <div>
          <span className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
            {service.category}
          </span>
          <h3 className="mt-1 font-[Poppins] text-lg font-bold text-[#082B67] group-hover:text-[#123F91]">
            {service.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#64748B]">
            {service.cardSummary}
          </p>
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 font-[Poppins] text-sm font-semibold text-[#E52332] group-hover:gap-2.5 transition-all">
          <span>Explore Service</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </Link>
  )
}
