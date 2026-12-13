import { Link } from 'react-router-dom'
import logoPng from '../assets/logos/bhavani-services-logo.png'
import { SITE_CONFIG } from '../data/siteConfig'

/**
 * Exact Bhavani Services logo lockup using the supplied transparent PNG.
 * Never distorts or alters the multicolour circular emblem.
 */
export default function BrandLogo({ variant = 'light', size = 'md', onClick }) {
  const isDark = variant === 'dark'
  const imgSize = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12 sm:h-13 sm:w-13'
  const titleSize = size === 'sm' ? 'text-lg' : 'text-xl sm:text-[22px]'

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-2.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] rounded-lg"
      aria-label={`${SITE_CONFIG.brandName} Home`}
    >
      <img
        src={logoPng}
        alt="Bhavani Services Logo"
        className={`${imgSize} object-contain shrink-0`}
      />
      <span className="flex flex-col leading-[1.05] tracking-tight">
        <span
          className={`font-[Poppins] font-extrabold ${titleSize} ${
            isDark ? 'text-white' : 'text-[#082B67]'
          }`}
        >
          Bhavani
        </span>
        <span
          className={`font-[Poppins] font-extrabold ${titleSize} ${
            isDark ? 'text-[#FFC928]' : 'text-[#E52332]'
          }`}
        >
          Services
        </span>
      </span>
    </Link>
  )
}
