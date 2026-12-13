import { SERVICES_PART_1 } from './servicesPart1'
import { SERVICES_PART_2 } from './servicesPart2'

export const ALL_SERVICES = [...SERVICES_PART_1, ...SERVICES_PART_2]

export const SERVICE_CATEGORIES = [
  {
    name: 'Home Maintenance',
    description:
      'Essential electrical, plumbing, cooling, painting, woodwork, and deep cleaning solutions for everyday comfort.',
    slugs: [
      'electrical-works',
      'plumbing-services',
      'ac-sales-services',
      'painting-works',
      'carpentry-works',
      'house-cleaning-services',
    ],
  },
  {
    name: 'Repairs & Technical Services',
    description:
      'Fast diagnostics, hardware upgrades, sales support, and repairs for printers, TVs, and computers.',
    slugs: ['printer-sales-repairs', 'tv-repairs', 'computer-repairs'],
  },
  {
    name: 'Interior & Renovation',
    description:
      'Turnkey interiors, modular kitchens, false ceilings, waterproofing, wall care, textures, flooring, and wood polish.',
    slugs: [
      'interior-design-renovation',
      'modular-kitchen-works',
      'gypsum-false-ceiling-pop-works',
      'waterproofing-services',
      'wall-care-smooth-finish',
      'exterior-texture-finish',
      'flooring-tiles-marbles',
      'wood-polish-services',
    ],
  },
  {
    name: 'Other Services',
    description:
      'Site-specific pest management and doorstep household or commercial scrap collection.',
    slugs: ['pest-control-services', 'scrap-services'],
  },
]

export function getServiceBySlug(slug) {
  return ALL_SERVICES.find((s) => s.slug === slug)
}

export function getServicesByCategory(categoryName) {
  const category = SERVICE_CATEGORIES.find((c) => c.name === categoryName)
  if (!category) return []
  return category.slugs
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean)
}
