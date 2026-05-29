/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Clock, Compass, Calendar, CheckSquare, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

interface LocationContactProps {
  bookUrl: string;
  waUrl: string;
}

export default function LocationContact({ bookUrl, waUrl }: LocationContactProps) {
  const phone = "+917718902412";
  const email = "skindulge7@gmail.com";
  const address = "Office No. 104 & 105, 1st Floor, Abundance Building, 90 Feet Road, Mulund (East), Mumbai - 400081";
  
  // Directions link to load Google Maps routing
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=Skindulge+Dermatology+Cosmetology+clinic+Mulund+East+Abundance+Building+Mumbai`;

  const convenienceSpecs = [
    "Easy-to-reach central Mulund East location",
    "Open daily except Tuesdays",
    "Comprehensive skin, hair & nail care",
    "Medical wisdom & aesthetic judgment"
  ];

  return (
    <section id="location" className="py-20 sm:py-28 bg-white overflow-hidden relative">
      
      {/* Visual background touches */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-50/40 rounded-full blur-3xl -z-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Asymmetric Joint Header with Location Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16" id="contact-header-block">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3 inline-block">Consultation Terminus</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark">
              Visit Skindulge Clinic
            </h2>
            <p className="font-sans text-xs sm:text-sm text-brand-muted mt-3 max-w-xl">
              Conveniently situated in Mumbai’s premier eastern corridor. Enter modern clinical suites crafted for supreme skincare comfort.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right text-xs text-gold-500 font-mono font-semibold" id="contact-trust-tag text-right">
            SERVING PATIENTS ACROSS MULUND & THANE
          </div>
        </div>

        {/* Outer Grid Splitting Contact and Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start" id="contact-grid">
          
          {/* Left Column: Direct Info Desk & floating card */}
          <div className="lg:col-span-5 space-y-8" id="contact-direct-info">
            
            <div className="bg-brand-offwhite p-8 rounded-3xl border border-gold-100 flex flex-col gap-6" id="contact-details-box">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-dark pb-4 border-b border-gold-100">
                Contact Directory
              </h3>

              {/* Address card */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gold-100 flex items-center justify-center shrink-0 text-gold-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-[13px] font-bold text-brand-dark mb-0.5">Clinic Location</h4>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {address}
                  </p>
                  <p className="text-[11px] font-mono text-gold-500 mt-1 uppercase tracking-wide">
                    Landmark: Near 90 Feet Road Junction
                  </p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gold-100 flex items-center justify-center shrink-0 text-gold-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-[13px] font-bold text-brand-dark mb-0.5">Telephone Inquiry</h4>
                  <a href={`tel:${phone}`} className="text-xs sm:text-sm text-brand-muted hover:text-gold-400 transition-colors leading-relaxed block font-semibold">
                    +91 77189 02412
                  </a>
                  <p className="text-[10px] text-brand-muted mt-0.5">Tap to dial from a mobile phone</p>
                </div>
              </div>

              {/* Email card */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gold-100 flex items-center justify-center shrink-0 text-gold-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-[13px] font-bold text-brand-dark mb-0.5">Electronic Mail</h4>
                  <a href={`mailto:${email}`} className="text-xs sm:text-sm text-brand-muted hover:text-gold-400 transition-colors leading-relaxed block font-semibold">
                    {email}
                  </a>
                </div>
              </div>

              {/* Timings card */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gold-100 flex items-center justify-center shrink-0 text-gold-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-[13px] font-bold text-brand-dark mb-0.5">Consultation Timings</h4>
                  <p className="text-xs sm:text-sm text-brand-muted font-semibold leading-relaxed">
                    Monday to Sunday: 10:00 AM – 8:00 PM
                  </p>
                  <p className="text-[11px] font-mono text-amber-600 mt-1 uppercase tracking-wide font-bold">
                    Tuesday: WEEKLY OFF
                  </p>
                </div>
              </div>

            </div>

            {/* Premium Floating convenience summary card */}
            <div className="bg-brand-dark text-white rounded-3xl p-6 sm:p-8 border border-gold-300/20 shadow-xl" id="contact-floating-summary">
              <h4 className="font-serif text-base sm:text-lg font-bold text-brand-offwhite mb-4">
                Integrated Medical Sanctuary
              </h4>
              <ul className="space-y-3">
                {convenienceSpecs.map((spec, sidx) => (
                  <li key={sidx} className="flex items-center text-xs text-brand-offwhite/90">
                    <CheckSquare className="w-4 h-4 text-gold-300 mr-2.5 shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              
              {/* Quick Communication Trigger buttons */}
              <div className="mt-6 pt-5 border-t border-gold-300/10 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${phone}`}
                  className="flex items-center justify-center py-2.5 text-xs font-bold border border-gold-300/40 rounded-full hover:bg-gold-50/15 text-white text-center transition-all"
                  id="cta-contact-dial"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5" />
                  Call Direct
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 rounded-full text-white text-center shadow-lg transition-all"
                  id="cta-contact-wa"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-100 fill-emerald-100" />
                  WhatsApp
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Embedded Google Maps iframe & buttons */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between" id="contact-map-column">
            
            <div className="relative w-full aspect-video sm:aspect-auto sm:h-[460px] rounded-3xl overflow-hidden border border-gold-100 shadow-lg bg-gray-100" id="map-frame-box">
              {/* Embedded Maps iframe of the live business */}
              <iframe
                title="Skindulge Dermatology Clinic Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.118228308432!2d72.964434275102!3d19.179124482046864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b93b6affffff%3A0xc3cca9b2c89dd118!2sSkindulge%20Dermatology%20%26%20Cosmetology%20clinic!5e0!3m2!1sen!2sin!4v1716912345678!5m2!1sen!2sin"
                className="w-full h-full border-0 rounded-3xl"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                id="maps-iframe"
              />
            </div>

            {/* Launch Map CTA strip directly beneath */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-[#FCFAF7] border border-gold-100/70 rounded-2xl" id="map-directions-bar">
              <span className="text-xs text-brand-muted font-medium text-center sm:text-left">
                *Landmark: Abundance Building, Office 104-105, 1st Floor, 90 Feet Road, Mulund (East).
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center text-xs font-extrabold text-brand-dark hover:text-gold-500 hover:border-gold-300 border border-gold-200 px-5 py-2.5 rounded-full bg-white shadow-sm shrink-0 transition-colors duration-200"
                id="cta-get-directions"
              >
                <Compass className="w-4 h-4 mr-1.5 text-gold-300" />
                Get Directions Route
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
