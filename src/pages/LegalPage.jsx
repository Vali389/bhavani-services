import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { SITE_CONFIG } from '../data/siteConfig'

export default function LegalPage({ type }) {
  const isPrivacy = type === 'privacy'
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'

  return (
    <>
      <SEO
        title={title}
        description={`${title} for ${SITE_CONFIG.brandName} home and office maintenance services.`}
      />

      <section className="bg-[#082B67] py-10 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1.5 text-xs text-slate-300">
            <Link to="/" className="hover:text-[#FFC928]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#FFC928]">{title}</span>
          </nav>
          <h1 className="text-3xl font-extrabold text-white">{title}</h1>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-[#17243B] sm:px-6 sm:text-base lg:px-8">
          {isPrivacy ? (
            <>
              <p>
                {SITE_CONFIG.brandName} respects your privacy. When you submit a booking or
                contact enquiry through our website, phone ({SITE_CONFIG.phoneDisplay}),
                WhatsApp ({SITE_CONFIG.whatsappDisplay}), or email ({SITE_CONFIG.email}), we
                collect only the details needed to coordinate your requested service—such as
                your name, phone number, email address, location, preferred date, and service
                requirement.
              </p>
              <div>
                <h2 className="text-xl font-bold text-[#082B67]">How We Use Your Details</h2>
                <p className="mt-2 text-[#64748B]">
                  Your contact details are used solely to confirm appointments, assign
                  appropriate technicians, provide service estimates, and respond to follow-up
                  support queries. We do not sell or rent customer information to third parties.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#082B67]">Contact for Privacy Queries</h2>
                <p className="mt-2 text-[#64748B]">
                  If you would like to update or remove enquiry details shared with us, please
                  contact {SITE_CONFIG.email} or call {SITE_CONFIG.phoneDisplay}.
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                These Terms &amp; Conditions apply to maintenance, repair, sales, cleaning,
                scrap pickup, and interior service requests scheduled with {SITE_CONFIG.brandName}.
              </p>
              <div>
                <h2 className="text-xl font-bold text-[#082B67]">Service Scope &amp; Estimates</h2>
                <p className="mt-2 text-[#64748B]">
                  Final pricing for repairs, installations, waterproofing, painting, and
                  interior works depends on on-site inspection, required spare parts or
                  materials, and actual work area. Technicians confirm scope and charges before
                  commencing paid work.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#082B67]">Scheduling &amp; Availability</h2>
                <p className="mt-2 text-[#64748B]">
                  Standard service hours are {SITE_CONFIG.hoursDisplay} ({SITE_CONFIG.sundayStatus})
                  across {SITE_CONFIG.primaryArea}.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
