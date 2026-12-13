import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import BookingModal from './components/BookingModal'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollToTopButton from './components/ScrollToTopButton'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import LegalPage from './pages/LegalPage'
import ServicesPage from './pages/ServicesPage'
import {
  AcSalesServicesPage,
  CarpentryWorksPage,
  ComputerRepairsPage,
  ElectricalWorksPage,
  ExteriorTextureFinishPage,
  FlooringTilesMarblesPage,
  GypsumFalseCeilingPopWorksPage,
  HouseCleaningServicesPage,
  InteriorDesignRenovationPage,
  ModularKitchenWorksPage,
  PaintingWorksPage,
  PestControlServicesPage,
  PlumbingServicesPage,
  PrinterSalesRepairsPage,
  ScrapServicesPage,
  TvRepairsPage,
  WallCareSmoothFinishPage,
  WaterproofingServicesPage,
  WoodPolishServicesPage,
} from './pages/services'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function AppShell() {
  const [bookingState, setBookingState] = useState({ isOpen: false, defaultService: '' })

  const openBooking = (serviceTitle = '') => {
    setBookingState({ isOpen: true, defaultService: serviceTitle })
  }

  const closeBooking = () => {
    setBookingState((prev) => ({ ...prev, isOpen: false }))
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#17243B]">
      <ScrollToTop />
      <Header onBookClick={openBooking} />

      <main className="flex-1">
        <Routes>
          {/* 4 Main Pages */}
          <Route path="/" element={<HomePage onBookClick={openBooking} />} />
          <Route path="/about-us" element={<AboutPage onBookClick={openBooking} />} />
          <Route path="/our-services" element={<ServicesPage onBookClick={openBooking} />} />
          <Route path="/contact-us" element={<ContactPage onBookClick={openBooking} />} />

          {/* 19 Individual Service Detail Pages */}
          <Route
            path="/services/electrical-works"
            element={<ElectricalWorksPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/plumbing-services"
            element={<PlumbingServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/ac-sales-services"
            element={<AcSalesServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/painting-works"
            element={<PaintingWorksPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/printer-sales-repairs"
            element={<PrinterSalesRepairsPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/carpentry-works"
            element={<CarpentryWorksPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/pest-control-services"
            element={<PestControlServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/interior-design-renovation"
            element={<InteriorDesignRenovationPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/modular-kitchen-works"
            element={<ModularKitchenWorksPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/gypsum-false-ceiling-pop-works"
            element={<GypsumFalseCeilingPopWorksPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/waterproofing-services"
            element={<WaterproofingServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/wall-care-smooth-finish"
            element={<WallCareSmoothFinishPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/exterior-texture-finish"
            element={<ExteriorTextureFinishPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/flooring-tiles-marbles"
            element={<FlooringTilesMarblesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/house-cleaning-services"
            element={<HouseCleaningServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/wood-polish-services"
            element={<WoodPolishServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/scrap-services"
            element={<ScrapServicesPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/tv-repairs"
            element={<TvRepairsPage onBookClick={openBooking} />}
          />
          <Route
            path="/services/computer-repairs"
            element={<ComputerRepairsPage onBookClick={openBooking} />}
          />

          {/* Footer Legal Pages */}
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />

          {/* Fallback */}
          <Route path="*" element={<HomePage onBookClick={openBooking} />} />
        </Routes>
      </main>

      <Footer />
      <ScrollToTopButton />
      <FloatingWhatsApp />
      <BookingModal
        isOpen={bookingState.isOpen}
        defaultService={bookingState.defaultService}
        onClose={closeBooking}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
