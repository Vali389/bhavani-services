import { SITE_CONFIG } from '../data/siteConfig'

/**
 * Submits a service booking or contact enquiry to a configured backend endpoint.
 * Falls back to FormSubmit AJAX if VITE_BOOKING_ENDPOINT is not explicitly set.
 * Never fakes a successful response when a network/server error occurs.
 */
export async function submitEnquiry(payload) {
  const endpoint =
    import.meta.env.VITE_BOOKING_ENDPOINT ||
    `https://formsubmit.co/ajax/${SITE_CONFIG.email}`

  const body = {
    _subject: `New ${payload.service || 'Service'} Enquiry from ${payload.fullName}`,
    _template: 'table',
    fullName: payload.fullName,
    phone: payload.phone,
    email: payload.email || 'Not provided',
    service: payload.service,
    propertyType: payload.propertyType || 'Not specified',
    preferredDate: payload.preferredDate || 'Flexible',
    location: payload.location || 'Not specified',
    message: payload.message || 'No additional notes',
    sourcePage: payload.sourcePage || window.location.pathname,
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok || (data && data.success === 'false')) {
    const serverMsg =
      (data && data.message) ||
      `Submission could not be completed (status ${response.status}).`
    throw new Error(serverMsg)
  }

  return data || { ok: true }
}
