export const SITE_CONFIG = {
  brandName: 'Bhavani Services',
  tagline: 'Your One-Stop Solution for Home & Office Maintenance',
  positioning: ['Reliable', 'Affordable', 'On Time'],
  phoneDisplay: '+91 9121555767',
  phoneRaw: '+919121555767',
  whatsappDisplay: '9390686099',
  whatsappRaw: '919390686099',
  email: 'bhavaniservices.vja@gmail.com',
  hoursDisplay: 'Mon – Sat: 9:00 AM – 7:00 PM',
  sundayStatus: 'Sunday: Closed',
  address: 'BHEL, Hyderabad',
  primaryArea: 'Hyderabad',
  serviceLocations: ['BHEL, Hyderabad', 'Hyderabad'],
  copyrightYear: 2026,
}

export function getTelHref() {
  return `tel:${SITE_CONFIG.phoneRaw}`
}

export function getWhatsAppHref(customMessage) {
  const defaultMsg =
    'Hello Bhavani Services, I would like to enquire about your home & office maintenance services.'
  const text = encodeURIComponent(customMessage || defaultMsg)
  return `https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${text}`
}

export function getMailtoHref(subject, body) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString()
  return `mailto:${SITE_CONFIG.email}${query ? `?${query}` : ''}`
}
