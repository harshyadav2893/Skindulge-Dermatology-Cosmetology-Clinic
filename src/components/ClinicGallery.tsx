/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Grid, Eye, Maximize2, Shield, HeartHandshake } from "lucide-react";
import heroImg from "../assets/images/hero_dermatology_1780042119943.png";
import treatmentImg from "../assets/images/skincare_treatment_1780042165970.png";
import ambianceImg from "../assets/images/clinic_ambiance_1780042186464.png";
import doctorImg from "../assets/images/female_doctor_portrait_1780044441376.png";
import laserImg from "../assets/images/precision_laser_treatment_1780044463515.png";
import hairGfcImg from "../assets/images/hair_gfc_therapy_1780044482898.png";

export default function ClinicGallery() {
  const galleryItems = [
    {
      src: heroImg,
      category: "Clinic Lobby & Reception",
      title: "Warm, Pristine First Impression",
      aspect: "col-span-12 md:col-span-8 h-[280px] sm:h-[380px]"
    },
    {
      src: treatmentImg,
      category: "Aesthetic Treatment Suites",
      title: "Sterile Laser & Facials Setup",
      aspect: "col-span-12 md:col-span-4 h-[280px] sm:h-[380px]"
    },
    {
      src: laserImg,
      category: "Advanced USFDA Laser Therapy",
      title: "Precision Laser Toning & Rejuvenation",
      aspect: "col-span-12 md:col-span-6 h-[280px] sm:h-[350px]"
    },
    {
      src: hairGfcImg,
      category: "Growth Factor Concentrate (GFC)",
      title: "Follicle Rejuvenation & Scalp Therapy",
      aspect: "col-span-12 md:col-span-6 h-[280px] sm:h-[350px]"
    },
    {
      src: ambianceImg,
      category: "Bespoke Consulting Suite",
      title: "Private Consultation Environment",
      aspect: "col-span-12 md:col-span-4 h-[280px] sm:h-[380px]"
    },
    {
      src: doctorImg,
      category: "Dermatologist Consultation",
      title: "Dr. Punit Sakhare Patel, MD",
      aspect: "col-span-12 md:col-span-8 h-[280px] sm:h-[380px]"
    }
  ];

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FCFAF7] border-b border-gold-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Intro Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14" id="gallery-header-row">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Skindulge Experience Tour</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark" id="gallery-main-heading">
              Our Boutique Clinic Sanctuary
            </h2>
            <p className="font-sans text-xs sm:text-sm text-brand-muted mt-3 max-w-xl">
              Take a virtual glance into our premium, highly hygienic, state-of-the-art clinic suites centered around patient safety and clinical satisfaction.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 border border-gold-100 rounded-full" id="gallery-hygiene-badge">
              <Shield className="w-4 h-4 text-gold-300" />
              <span className="text-xs font-semibold text-brand-dark">100% Sterile & Sanitized Daily</span>
            </div>
          </div>
        </div>

        {/* Polished Asymmetric Grid */}
        <div className="grid grid-cols-12 gap-6 md:gap-8" id="gallery-asymmetric-grid">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden rounded-3xl border border-gold-100 bg-white group hover:shadow-xl transition-all duration-500 ${item.aspect}`}
              id={`gallery-item-${idx}`}
            >
              {/* Image with subtle hover zoom */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
                id={`gallery-img-${idx}`}
              />

              {/* Sophisticated Dark Gradient Panel */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />

              {/* Text content placed elegantly in negative space on bottom of card */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-300 font-bold block mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-white tracking-wide">
                    {item.title}
                  </h4>
                </div>
                
                {/* Visual expansion helper dot */}
                <div className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-xs border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-gold-300 hover:text-brand-dark transition-all duration-300 shrink-0 select-none">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Real-time Aesthetic values callout */}
        <div className="mt-16 bg-white border border-gold-100 p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6" id="gallery-callout">
          <div className="flex items-center gap-4 text-left">
            <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="font-serif text-sm font-bold text-brand-dark">Aesthetic Comfort & Strict Discretion</p>
              <p className="text-xs text-brand-muted mt-0.5">We maintain strict confidentiality protocols. Our consulting windows and surgery suites are fully private and safely isolated.</p>
            </div>
          </div>
          <div className="text-xs font-semibold text-gold-500 font-mono" id="gallery-callout-tag">
            SKINDULGE SERVICES INC.
          </div>
        </div>

      </div>
    </section>
  );
}
