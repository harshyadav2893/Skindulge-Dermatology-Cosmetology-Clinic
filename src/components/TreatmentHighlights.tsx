/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Sparkles, CheckCircle, Crosshair, Users, Shield, RefreshCw, Zap, Flame, Eye, ArrowRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import treatmentSkincare from "../assets/images/skincare_treatment_1780042165970.png";
import treatmentLaser from "../assets/images/precision_laser_treatment_1780044463515.png";
import treatmentHair from "../assets/images/hair_gfc_therapy_1780044482898.png";
import treatmentAmbiance from "../assets/images/clinic_ambiance_1780042186464.png";

export default function TreatmentHighlights() {
  const [activeHighlight, setActiveHighlight] = useState<number>(0);

  const focusAreas = [
    {
      title: "Acne & Scar Treatments",
      sub: "REMODEL FIBROUS TISSUE",
      icon: <Flame className="w-5 h-5 text-gold-400" />,
      description: "Combining MNRF (Microneedling Fractional Radiofrequency), TCA cross, subcision, and personalized chemical peels to restructure dermal deep-layer scars.",
      img: treatmentSkincare
    },
    {
      title: "Pigmentation Care & Tone",
      sub: "MELANOSOME REGULATION",
      icon: <Zap className="w-5 h-5 text-gold-400" />,
      description: "Targeted laser toning, carbon peeling, and prescription-strength tyrosinase inhibitors to resolve deep melasma and post-inflammatory pigmentation.",
      img: treatmentLaser
    },
    {
      title: "Advanced Hair Rejuvenation",
      sub: "FOLLICLE RESTORATION",
      icon: <RefreshCw className="w-5 h-5 text-gold-400" />,
      description: "Harnessing Growth Factor Concentrate (GFC), biological scalp exosomes, and QR678 peptide solutions for medical-grade follicle awakening.",
      img: treatmentHair
    },
    {
      title: "Injectable Artistry",
      sub: "NEUROMODULATION & VOLUMIZATION",
      icon: <Sparkles className="w-5 h-5 text-gold-400" />,
      description: "Precision-guided botulinum, skin boosters, and hyaluronic acid fillers that naturally contour sagging structures and replenish skeletal volume.",
      img: treatmentAmbiance
    }
  ];

  const philosophyPillars = [
    {
      step: "01",
      title: "Diagnosis-Led Treatment",
      description: "We never prescribe blindly. Every treatment begins with a thorough medical look under polarized light to assess vascularity, melanin depth, and sebum profiles."
    },
    {
      step: "02",
      title: "Bespoke Personalized Protocols",
      description: "No templates or fixed packages. Your skin or scalp recipe is mapped dynamically based on your physical phototype, lifestyle factor, and clinical timeline."
    },
    {
      step: "03",
      title: "Refined Aesthetic Judgment",
      description: "Guided by soft, proportionate, scientific beauty calculations. We restore anatomical youth and shape without ever compromising your biological natural expression."
    },
    {
      step: "04",
      title: "Clinical Safe Execution",
      description: "Rigorous diagnostic monitoring and followups. We administer under absolute sterile clinical conditions using only certified, USFDA-compliant tech."
    }
  ];

  return (
    <section id="treatments" className="py-20 sm:py-28 bg-white border-b border-gold-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Clinical Transformation</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark">
            Focused Skincare Treatments
          </h2>
          <p className="font-sans text-xs sm:text-sm text-brand-muted mt-3">
            Explore carefully configured, high-efficacy workflows compiled by Dr. Punit to target persistent skin, hair, and cosmetic concerns.
          </p>
        </div>

        {/* Asymmetrical Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center" id="treatments-interactive">
          
          {/* Left Area: Visual Representation of focusAreas */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 bg-brand-offwhite">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeHighlight}
                  src={focusAreas[activeHighlight].img}
                  alt={focusAreas[activeHighlight].title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                  id={`treatment-interactive-img-${activeHighlight}`}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent pointer-events-none" />
            </div>
            
            {/* Backdrop gold element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold-100 rounded-2xl -z-5 blur-xs" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-200/50 rounded-full -z-5 blur-xl" />
          </div>

          {/* Right Area: List of focusAreas click triggers */}
          <div className="lg:col-span-7 space-y-4" id="treatment-focus-right-column">
            {focusAreas.map((area, idx) => (
              <div
                key={idx}
                onClick={() => setActiveHighlight(idx)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex gap-4 ${
                  activeHighlight === idx
                    ? "bg-brand-offwhite border-gold-300/80 shadow-md translate-x-1"
                    : "bg-white border-gold-50/70 hover:border-gold-100"
                }`}
                id={`treatment-area-${idx}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all ${
                  activeHighlight === idx
                    ? "bg-brand-dark text-white border-brand-dark"
                    : "bg-gold-50 text-gold-400 border-gold-100"
                }`}>
                  {area.icon}
                </div>
                <div>
                  <span className="font-mono text-[9px] font-bold text-gold-400 tracking-wider inline-block mb-1">
                    {area.sub}
                  </span>
                  <h4 className="font-serif text-base font-bold text-brand-dark mb-1">
                    {area.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Doctor Curated Care Philosophy - Column Grid */}
        <div className="mt-24 sm:mt-32 pt-20 border-t border-gold-100/60" id="philosophy-strip">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Our Core Philosophy</p>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-brand-dark leading-tight" id="philosophy-title-banner">
                Discover Dr. Punit’s Curated Treatment Design <br />
                <span className="text-gold-400 italic font-serif font-normal">For Real, Remarkable Results.</span>
              </h3>
            </div>
            <div className="lg:col-span-5 lg:pl-6 pt-4 text-brand-muted text-xs sm:text-sm leading-relaxed" id="philosophy-subtext-banner">
              Unlike industrial skin assembly lines, Skindulge is governed strictly by specialized diagnostic principles. Dr. Punit Sakhare Patel reviews every patient's response variables directly. We reject short-lived chemical tricks, prioritizing your long-term skin health.
            </div>
          </div>

          {/* Pillars List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8" id="philosophy-pillars-grid">
            {philosophyPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-brand-offwhite p-6 sm:p-8 rounded-3xl border border-gold-100 flex flex-col justify-between hover:border-gold-300 hover:shadow-xs transition-all duration-300"
                id={`philosophy-pillar-${idx}`}
              >
                <div>
                  {/* Step ID Display */}
                  <span className="font-mono text-xs text-gold-400 font-semibold tracking-wider block mb-4">
                    {pillar.step} / PILLAR
                  </span>
                  <h4 className="font-serif text-[15px] sm:text-base font-bold text-brand-dark mb-2.5">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
