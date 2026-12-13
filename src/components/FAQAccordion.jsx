import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

export default function FAQAccordion({ items, title = 'Frequently Asked Questions' }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="w-full">
      {title && (
        <div className="mb-6 flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#082B67] text-[#FFC928]">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-2xl font-bold text-[#082B67] sm:text-[28px]">{title}</h2>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-xl border transition-colors ${
                isOpen
                  ? 'border-[#123F91]/30 bg-white card-shadow'
                  : 'border-slate-200 bg-white hover:border-[#123F91]/30'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-[Poppins] text-[15px] font-semibold text-[#17243B] sm:text-base">
                  {item.q}
                </span>
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                    isOpen
                      ? 'rotate-180 bg-[#082B67] text-[#FFC928]'
                      : 'bg-[#F5F7FB] text-[#082B67]'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div
                className={`grid transition-all duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-slate-100 px-5 pt-3 pb-4 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
