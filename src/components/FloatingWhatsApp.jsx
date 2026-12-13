import { getWhatsAppHref } from '../data/siteConfig'
import WhatsAppIcon from './WhatsAppIcon'

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Bhavani Services on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] py-3 pr-4 pl-3.5 text-white shadow-xl ring-4 ring-white/80 transition-transform duration-200 hover:scale-105 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-[#FFC928]"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="hidden font-[Poppins] text-sm font-semibold sm:inline">
        WhatsApp Us
      </span>
    </a>
  )
}
