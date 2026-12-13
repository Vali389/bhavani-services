import { useEffect } from 'react'
import { SITE_CONFIG } from '../data/siteConfig'

/**
 * Updates document title, meta description, and JSON-LD structured data per route.
 */
export default function SEO({ title, description, schema }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_CONFIG.brandName}`
      : `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`
    document.title = fullTitle

    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute(
      'content',
      description ||
        `${SITE_CONFIG.brandName} offers reliable, affordable, and on-time home & office maintenance, repair, sales, and interior solutions in ${SITE_CONFIG.primaryArea}.`,
    )

    const existingScript = document.getElementById('bhavani-jsonld')
    if (existingScript) existingScript.remove()

    const jsonLd = schema || {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.brandName,
      description: description || SITE_CONFIG.tagline,
      telephone: SITE_CONFIG.phoneDisplay,
      email: SITE_CONFIG.email,
      areaServed: SITE_CONFIG.serviceLocations,
      openingHours: 'Mo-Sa 09:00-19:00',
    }

    const script = document.createElement('script')
    script.id = 'bhavani-jsonld'
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(script)

    return () => {
      const s = document.getElementById('bhavani-jsonld')
      if (s) s.remove()
    }
  }, [title, description, schema])

  return null
}
