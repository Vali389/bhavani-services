import { getServiceBySlug } from '../../data/servicesData'
import ServiceDetailPage from '../ServiceDetailPage'

function createServicePage(slug) {
  return function IndividualServicePage({ onBookClick }) {
    const service = getServiceBySlug(slug)
    return <ServiceDetailPage service={service} onBookClick={onBookClick} />
  }
}

export const ElectricalWorksPage = createServicePage('electrical-works')
export const PlumbingServicesPage = createServicePage('plumbing-services')
export const AcSalesServicesPage = createServicePage('ac-sales-services')
export const PaintingWorksPage = createServicePage('painting-works')
export const PrinterSalesRepairsPage = createServicePage('printer-sales-repairs')
export const CarpentryWorksPage = createServicePage('carpentry-works')
export const PestControlServicesPage = createServicePage('pest-control-services')
export const InteriorDesignRenovationPage = createServicePage('interior-design-renovation')
export const ModularKitchenWorksPage = createServicePage('modular-kitchen-works')
export const GypsumFalseCeilingPopWorksPage = createServicePage('gypsum-false-ceiling-pop-works')
export const WaterproofingServicesPage = createServicePage('waterproofing-services')
export const WallCareSmoothFinishPage = createServicePage('wall-care-smooth-finish')
export const ExteriorTextureFinishPage = createServicePage('exterior-texture-finish')
export const FlooringTilesMarblesPage = createServicePage('flooring-tiles-marbles')
export const HouseCleaningServicesPage = createServicePage('house-cleaning-services')
export const WoodPolishServicesPage = createServicePage('wood-polish-services')
export const ScrapServicesPage = createServicePage('scrap-services')
export const TvRepairsPage = createServicePage('tv-repairs')
export const ComputerRepairsPage = createServicePage('computer-repairs')
