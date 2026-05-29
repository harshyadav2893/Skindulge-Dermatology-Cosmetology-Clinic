/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, HeartPulse, Sparkles, MapPin, Compass, Clock } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const values = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold-400" />,
      title: "Science-Backed & Safe",
      tagline: "INTEGRITY FIRST",
      description: "Our core is absolute medical credibility. We utilize only USFDA-cleared technologies, sterile clinical tools, and clinically proven pharmaceuticals. Dr. Punit personally reviews, adjusts, and approves every dosage and treatment protocol."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-gold-400" />,
      title: "Scientific Aesthetics",
      tagline: "AESTHETIC SENSE",
      description: "We avoid the over-filled, artificial look. We specialize in enhancing your biological skin-health and hair density, blending dermatological science with aesthetic judgment to craft refined, balanced results that highlight your unique features."
    },
    {
      icon: <HeartPulse className="w-6 h-6 text-gold-400" />,
      title: "Personalized Diagnosis",
      tagline: "BESPOKE FORMULATIONS",
      description: "No two skin cells are identical. We provide dedicated, unrushed, private consulting sessions where your hair, nail, or skin disorder is evaluated thoroughly. Your care plan is curated specifically for your skin phototype and lifestyle."
    },
    {
      icon: <Compass className="w-6 h-6 text-gold-400" />,
      title: "Pure Convenience",
      tagline: "ACCESSIBLE LUXURY",
      description: "Located at the premium Abundance Building on 90 Feet Road, Mulund East, our clinic offers spacious, hygienic, boutique clinical suites. We are open all week from 10:00 AM to 8:00 PM (except Tuesdays) to accommodate your busy schedule."
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 sm:py-28 bg-[#FCFAF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Asymmetrical Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-24" id="why-header-block">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">The Skindulge Distinction</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark leading-tight" id="why-heading">
              Medically Sound Care. <br className="hidden sm:inline" />
              Tailored Visual confidence.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pl-4">
            <p className="text-sm text-brand-muted leading-relaxed">
              Discover a boutique, dermatologist-supervised wellness destination in Mulund East, designed to provide safety and evidence-driven skin restoration, rejuvenation, and advanced aesthetic enhancements.
            </p>
          </div>
        </div>

        {/* Dynamic Bento/Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10" id="why-features-grid">
          {values.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white hover:bg-white border border-gold-100 p-8 sm:p-10 rounded-3xl hover:border-gold-300 hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
              id={`why-card-${idx}`}
            >
              {/* Subtle visual touch: light background card accent badge */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-50/50 to-transparent rounded-bl-3xl -z-10 group-hover:scale-110 transition-transform" />

              <div className="flex flex-col h-full justify-between">
                <div>
                  {/* Category Tracker Tag */}
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-500 font-bold mb-3 inline-block bg-gold-50 rounded-md px-2 py-0.5" id={`why-badge-tag-${idx}`}>
                    {item.tagline}
                  </span>
                  
                  {/* Flex Header with Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gold-50/80 border border-gold-100 flex items-center justify-center shrink-0 group-hover:bg-gold-100 transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-dark">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-brand-muted text-xs sm:text-sm leading-relaxed" id={`why-description-${idx}`}>
                    {item.description}
                  </p>
                </div>

                {/* Local highlight helper embedded naturally */}
                {idx === 3 && (
                  <div className="mt-6 pt-5 border-t border-gold-50 flex items-center gap-4 text-xs font-semibold text-brand-dark">
                    <div className="flex items-center gap-1.5 bg-gold-100/40 px-3 py-1.5 rounded-full" id="why-timings-badge">
                      <Clock className="w-3.5 h-3.5 text-gold-400" />
                      <span>Mon–Sun 10 AM–8 PM (Tuesday Closed)</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Convenience Row */}
        <div className="mt-12 bg-brand-dark text-white rounded-3xl p-6 sm:p-8 border border-gold-300/25 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl" id="why-floating-banner">
          <div className="flex items-center gap-4 flex-col sm:flex-row text-center sm:text-left">
            <div className="w-12 h-12 bg-gold-300/10 rounded-full border border-gold-300/30 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6 text-gold-300" />
            </div>
            <div>
              <p className="font-serif text-base sm:text-lg font-bold text-brand-offwhite">Boutique Clinic Setup in Mulund East</p>
              <p className="text-xs text-brand-offwhite/70 mt-1">Easily reachable premium clinical suites centered between Mulund East, Nahur, and Thane.</p>
            </div>
          </div>
          <a
            href="#location"
            className="shrink-0 bg-gold-300 hover:bg-gold-400 text-brand-dark text-xs font-bold px-6 py-3 rounded-full shadow-lg transition-all"
            id="why-banner-cta"
          >
            Get Location Matrix
          </a>
        </div>

      </div>
    </section>
  );
}
