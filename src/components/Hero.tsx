/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { motion } from "motion/react";
import heroImg from "../assets/images/hero_dermatology_1780042119943.png";

interface HeroProps {
  bookUrl: string;
}

export default function Hero({ bookUrl }: HeroProps) {
  const trustBadges = [
    { title: "9+ Years Experience", subtitle: "MD Dermatologist" },
    { title: "Founder & Director", subtitle: "Skindulge Clinic" },
    { title: "Mulund East, Mumbai", subtitle: "Central Premium Hub" },
    { title: "Clinical & Aesthetic", subtitle: "Comprehensive Care" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 sm:pt-32 pb-16 flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#FCFAF7] via-[#FAF6EE] to-[#FCFAF7]"
    >
      {/* Background Decor */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-gold-50/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-gold-100/35 rounded-full blur-3xl -z-10" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-15 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center self-start bg-gold-100/50 border border-gold-200/60 rounded-full px-4 py-1.5 mb-6 text-xs font-semibold uppercase tracking-widest text-gold-500"
              id="hero-tagline-badge"
            >
              <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-gold-400" />
              Dr. Punit Sakhare Patel, MD
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-brand-dark leading-[1.12]"
              id="hero-headline"
            >
              Where Clinical Expertise Meets <span className="italic font-normal text-gold-400 font-serif">Aesthetic Confidence</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[15px] sm:text-base md:text-lg leading-relaxed text-brand-muted max-w-2xl"
              id="hero-subtext"
            >
              Advanced skin, hair, and nail care in Mumbai. Led by Dr. Punit Sakhare Patel, Skindulge integrates expert medical diagnosis with state-of-the-art aesthetic treatments to achieve remarkable, clinically-sound results.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-start"
              id="hero-cta-buttons"
            >
              <a
                href={bookUrl}
                target="_blank"
                rel="noreferrer"
                className="shimmer-btn flex items-center justify-center font-bold text-[14px] text-white px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                id="hero-cta-book"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Clinic Consult
              </a>
              <a
                href="#services"
                className="flex items-center justify-center font-semibold text-[14px] text-brand-dark hover:text-gold-400 bg-white hover:bg-gold-50 border border-gold-200 px-8 py-4 rounded-full shadow-xs hover:border-gold-300 transition-all duration-300"
                id="hero-cta-services"
              >
                Explore Services
                <ArrowRight className="w-4 h-4 ml-2 text-gold-300 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Direct Details Banner (Mulund + Hours) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-10 pt-6 border-t border-gold-100/80 flex flex-wrap gap-x-8 gap-y-3 text-xs text-brand-muted"
            >
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-gold-400 mr-2 shrink-0"></span>
                <span><strong>Address:</strong> Mulund (East), 90 Feet Road (Opp Abundance Building)</span>
              </div>
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 shrink-0"></span>
                <span><strong>Timings:</strong> 10:00 AM – 8:00 PM (Tuesday Off)</span>
              </div>
            </motion.div>

          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end" id="hero-image-block">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, r: 15 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-sm sm:max-w-md lg:max-w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/5] object-cover rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src={heroImg}
                alt="Skindulge Dermatology Clinic Interior"
                className="w-full h-full object-cover select-none scale-102 hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
                id="hero-main-img"
              />
              {/* Image Overlay Panel */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 via-transparent to-transparent" />
              
              {/* Doctor Confidence Badge on Image */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-gold-100 rounded-xl p-4 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 text-gold-300 fill-gold-300" />
                </div>
                <div>
                  <h4 className="font-serif text-[13px] font-bold text-brand-dark leading-tight">Celebrity Trusted Dermatologist</h4>
                  <p className="text-[11px] text-brand-muted mt-0.5">Advanced Medical Protocols for Real Results</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* 4-Bento Trust Strip */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6" id="hero-trust-strip">
          {trustBadges.map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/80 hover:bg-white border border-gold-100 p-5 rounded-2xl hover:border-gold-200 hover:shadow-xs transition-all duration-300"
              id={`trust-badge-${idx}`}
            >
              <p className="font-serif text-base sm:text-lg font-bold text-brand-dark">
                {badge.title}
              </p>
              <p className="text-[11px] uppercase tracking-wider font-mono text-gold-400 mt-1">
                {badge.subtitle}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
