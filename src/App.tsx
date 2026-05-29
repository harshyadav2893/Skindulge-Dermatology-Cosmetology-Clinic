/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, Calendar, MessageSquare, Heart } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutDoctor from "./components/AboutDoctor";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import TreatmentHighlights from "./components/TreatmentHighlights";
import ClinicGallery from "./components/ClinicGallery";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import LocationContact from "./components/LocationContact";
import Footer from "./components/Footer";

export default function App() {
  const bookUrl = "https://www.skindulge.co.in/blank-1";
  const phoneRaw = "+917718902412";
  const waUrl = "https://wa.me/917718902412?text=Hello%20Dr.%20Punit,%20I'd%20like%20to%20book%20an%20appointment%20with%20Skindulge%20Clinic.";

  return (
    <div className="relative min-h-screen bg-brand-offwhite text-brand-dark selection:bg-gold-200 selection:text-brand-dark" id="app-root-container">
      
      {/* 1. Dynamic Sticky Navigation */}
      <Navbar bookUrl={bookUrl} phone={phoneRaw} />

      {/* 2. Main Content Blocks */}
      <main id="app-main-content">
        
        {/* Home Banner */}
        <Hero bookUrl={bookUrl} />

        {/* Doctor Credibility Bio Box */}
        <AboutDoctor />

        {/* Philosophy Core / Why Us */}
        <WhyChooseUs />

        {/* Dynamic Category Services Desk */}
        <Services />

        {/* Skincare / Scalp Treatment Highlights */}
        <TreatmentHighlights />

        {/* Virtual Tour Chamber */}
        <ClinicGallery />

        {/* Patient Review Cards */}
        <Testimonials />

        {/* Curated Interactive FAQ Accordion */}
        <FAQ bookUrl={bookUrl} />

        {/* Interactive Google Map & Booking Desk */}
        <LocationContact bookUrl={bookUrl} waUrl={waUrl} />

      </main>

      {/* 3. Conversion Footer Panel */}
      <Footer bookUrl={bookUrl} />

      {/* 4. Elegant Mobile Floating CTA Bar - Anchors at bottom for viewport < sm */}
      <div 
        className="sm:hidden fixed bottom-4 inset-x-4 z-40 bg-brand-dark/95 backdrop-blur-md border border-gold-300/30 rounded-2xl p-3 shadow-2xl flex items-center justify-between gap-3 animate-slide-up"
        id="mobile-bottom-bar"
      >
        <a
          href={`tel:${phoneRaw}`}
          className="flex-1 flex items-center justify-center py-3 bg-white border border-gold-200 rounded-xl text-brand-dark font-bold text-xs hover:bg-gold-50 shadow-sm transition-colors text-center"
          id="mobile-bar-dial"
        >
          <Phone className="w-3.5 h-3.5 mr-1.5 text-gold-400" />
          Call Desk
        </a>
        <a
          href={bookUrl}
          target="_blank"
          rel="noreferrer"
          className="shimmer-btn flex-1 flex items-center justify-center py-3 rounded-xl text-white font-bold text-xs shadow-md transition-all text-center"
          id="mobile-bar-book"
        >
          <Calendar className="w-3.5 h-3.5 mr-1.5" />
          Book Slot
        </a>
      </div>

    </div>
  );
}
