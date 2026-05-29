/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Stethoscope, Sparkles, Award, ShieldAlert, Check, Beaker, Flame, Droplets,
  FolderHeart, Scissors, CheckCircle, Eye, ChevronRight, Activity, Smile
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ServiceCategory, FeaturedService } from "../types";

export default function Services() {
  const [activeTab, setActiveTab] = useState<"clinical" | "aesthetic" | "featured">("clinical");

  const clinicalCategory: ServiceCategory = {
    id: "clinical",
    title: "Medical & Dermatosurgery",
    tagline: "DIAGNOSTIC EXCELLENCE & SURGICAL PRECISION",
    iconName: "clinical",
    services: [
      {
        id: "c1",
        name: "General Dermatology Consultations",
        description: "Comprehensive medical assessment and diagnosis of skin, hair, and nail disorders, including acne, eczema, psoriasis, and dermatitis."
      },
      {
        id: "c2",
        name: "Pediatric Dermatology",
        description: "Gentle, expert dermatological care specifically calibrated for newborns, children, and teenagers' sensitive skin systems."
      },
      {
        id: "c3",
        name: "Skin Biopsy & Diagnostics",
        description: "Accurate punch, shave, or excisional biopsy for precise histopathological examination of suspicious skin growths."
      },
      {
        id: "c4",
        name: "Vitiligo Surgeries",
        description: "Advanced surgical options (including melanocyte grafting and blister grafting) for stable vitiligo patches."
      },
      {
        id: "c5",
        name: "Keloid & Hypertrophic Scar Treatment",
        description: "Intralesional therapies, cryotherapy, or surgical repair targeting difficult keloids for flattening and relief."
      },
      {
        id: "c6",
        name: "Warts, Skin Tags & Milia Excision",
        description: "Quick, hygienic, scar-free removal of benign cosmetic issues using electrocautery or radiofrequency procedures."
      },
      {
        id: "c7",
        name: "Mole and Cyst Surgical Removal",
        description: "Elegant medical excision of sebaceous or epidermoid cysts, lipomas, and moles with optimal suturing."
      },
      {
        id: "c8",
        name: "Biological & Biosimilar Injections",
        description: "Targeted systemic immunological therapies for refractory psoriasis, eczema, or severe chronic hives."
      },
      {
        id: "c9",
        name: "PRF (Platelet-Rich Fibrin) Surgical Care",
        description: "Advanced cell-mesh fibrin therapy deployed directly to wounds, surgical zones, or active healing areas."
      },
      {
        id: "c10",
        name: "STDs & Leprosy Consultations",
        description: "Private, strictly confidential consultations, diagnostics, and definitive prescription protocols."
      }
    ]
  };

  const aestheticCategory: ServiceCategory = {
    id: "aesthetic",
    title: "Aesthetic & Aesthetic Medicine",
    tagline: "HARMONIOUS REJUVENATION & CELLULAR REGENERATION",
    iconName: "aesthetic",
    services: [
      {
        id: "a1",
        name: "USFDA Laser Hair Reduction",
        description: "Gentle, premium laser sessions that destroy hair follicles at the roots across skin, face, or total body."
      },
      {
        id: "a2",
        name: "Chemical Peels & Glow Treatments",
        description: "Acids of various depithelializing strengths to clear pigment, acne, and reveal a pristine skin texture."
      },
      {
        id: "a3",
        name: "Laser Toning & Carbon Peeling",
        description: "Gentle collagen heating and deep pore cleaning using specialized Q-switched lasers for brightness."
      },
      {
        id: "a4",
        name: "Acne & Scar Revisions (MNRF)",
        description: "Microneedling Fractional Radiofrequency (MNRF) which remodels fibrous scars from the inside out."
      },
      {
        id: "a5",
        name: "Hydrafacials & Medical Facials",
        description: "Deep exfoliation, hydration, and vitamin infusion custom-tailored to Mumbai's environment."
      },
      {
        id: "a6",
        name: "Stem Cell & Exosomes Therapy",
        description: "Advanced molecular triggers that rejuvenate dull facial skin and stimulate hair growth."
      },
      {
        id: "a7",
        name: "PRP & GFC Hair Growth Therapy",
        description: "Growth Factor Concentrate (GFC) containing pristine, cell-free growth factors for active hair restoration."
      },
      {
        id: "a8",
        name: "Fillers & Skin Booster Injections",
        description: "Hyaluronic acid gels for volume restoration, cheek contouring, and deep hydration boosting."
      },
      {
        id: "a9",
        name: "Botulinum Toxin Injections",
        description: "Precision medical injectables for fine lines, wrinkles, crow's feet, and masseter jawline thinning."
      },
      {
        id: "a10",
        name: "Non-Surgical Facelift & Tightening",
        description: "High-intensity procedures or scalp thread architectures configured to lift sagging tissues."
      }
    ]
  };

  const featuredServices: FeaturedService[] = [
    {
      id: "f1",
      name: "Vitiligo Micro-Surguries",
      description: "State-of-the-art epidermal cell suspensions and miniature punch grafting for stable vitiligo patches, designed to restore original pigmentation patterns securely.",
      highlightText: "High Success Pigment Redistribution",
      benefits: [
        "In-depth patient suitability screening",
        "Performed under pristine, sterile local anesthesia",
        "Minimal downtime with excellent cosmetic blend",
        "Advanced tissue suspension techniques"
      ],
      iconName: "vitiligo"
    },
    {
      id: "f2",
      name: "Pediatric Dermatology Routine",
      description: "Comprehensive medical treatment for neonatal rashes, infant eczema, genetic skin conditions, and pediatric allergies with delicate, empathetic care.",
      highlightText: "Ultra-Gentle, Bespoke Prescriptions",
      benefits: [
        "Tailored pediatric safety profiles",
        "Empathetic consulting style for children",
        "Steroid-sparing treatment routes where possible",
        "Parental counseling on daily emollient barriers"
      ],
      iconName: "pediatric"
    },
    {
      id: "f3",
      name: "Keloid Multi-Modal Therapy",
      description: "Customized sequential care incorporating diagnostic mapping, serial intralesional medical infusions, or pristine surgical excision paired with immediate preventative therapy.",
      highlightText: "Relief from Intense Itching & Flattening",
      benefits: [
        "Targeted medication to stop keloid cell growth",
        "Combination crying/injection protocols",
        "Minimized risk of recurrence with strict post-op checkups",
        "Visible flattening and softening after serial sessions"
      ],
      iconName: "keloids"
    },
    {
      id: "f4",
      name: "Skin Tone Restoration Program",
      description: "A comprehensive multi-therapy protocol customized for stubborn melasma, Mumbai sun tan, post-inflammatory pigmentation, and age spots.",
      highlightText: "Deep Pigment Reduction Suite",
      benefits: [
        "Combination of medical peels and skin-toning lasers",
        "Cellular repair boosters and medical grade antioxidants",
        "Bespoke home-care maintenance creams provided",
        "Reverses solar photo-damage safely"
      ],
      iconName: "pigment"
    }
  ];

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#FCFAF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Our Clinical Portfolio</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark">
            Expert Treatment Solutions
          </h2>
          <p className="font-sans text-xs sm:text-sm text-brand-muted mt-3 max-w-xl mx-auto">
            Explore our curated menu of clinical diagnostics, minor surgeries, and sophisticated facial and scalp rejuvenation procedures.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-14" id="services-tabs-container">
          <div className="inline-flex bg-gold-50 p-1 sm:p-1.5 rounded-full border border-gold-200/40">
            <button
              onClick={() => setActiveTab("clinical")}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === "clinical"
                  ? "bg-brand-dark text-white shadow-md scale-102"
                  : "text-brand-dark/70 hover:text-brand-dark hover:bg-gold-100/50"
              }`}
              id="tab-btn-clinical"
            >
              <Stethoscope className="w-4 h-4 mr-1 text-gold-300" />
              Clinical Dermatology
            </button>
            <button
              onClick={() => setActiveTab("aesthetic")}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === "aesthetic"
                  ? "bg-brand-dark text-white shadow-md scale-102"
                  : "text-brand-dark/70 hover:text-brand-dark hover:bg-gold-100/50"
              }`}
              id="tab-btn-aesthetic"
            >
              <Sparkles className="w-4 h-4 mr-1 text-gold-300" />
              Aesthetic & Lasers
            </button>
            <button
              onClick={() => setActiveTab("featured")}
              className={`flex items-center gap-1.5 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === "featured"
                  ? "bg-brand-dark text-white shadow-md scale-102"
                  : "text-brand-dark/70 hover:text-brand-dark hover:bg-gold-100/50"
              }`}
              id="tab-btn-featured"
            >
              <Award className="w-4 h-4 mr-1 text-gold-300" />
              Featured Spotlights
            </button>
          </div>
        </div>

        {/* Categories / Grid displaying with dynamic transitions */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* Tab A: Clinical Services */}
            {activeTab === "clinical" && (
              <motion.div
                key="clinical"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                id="clinical-services-grid"
              >
                {clinicalCategory.services.map((srv, idx) => (
                  <div
                    key={srv.id}
                    className="bg-white hover:bg-white border border-gold-100/60 hover:border-gold-300 p-6 sm:p-8 rounded-2xl hover:shadow-md transition-all duration-300 flex gap-4 group"
                    id={`clinical-srv-${srv.id}`}
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 text-gold-400 group-hover:scale-105 transition-transform">
                      <Stethoscope className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-[15px] sm:text-base font-bold text-brand-dark mb-1.5 group-hover:text-gold-500 transition-colors">
                        {srv.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab B: Aesthetic Services */}
            {activeTab === "aesthetic" && (
              <motion.div
                key="aesthetic"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
                id="aesthetic-services-grid"
              >
                {aestheticCategory.services.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white hover:bg-white border border-gold-100/60 hover:border-gold-300 p-6 sm:p-8 rounded-2xl hover:shadow-md transition-all duration-300 flex gap-4 group"
                    id={`aesthetic-srv-${srv.id}`}
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold-50 border border-gold-100 flex items-center justify-center shrink-0 text-gold-400 group-hover:scale-105 transition-transform">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-[15px] sm:text-base font-bold text-brand-dark mb-1.5 group-hover:text-gold-400 transition-colors">
                        {srv.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab C: Featured Spotlights */}
            {activeTab === "featured" && (
              <motion.div
                key="featured"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                id="featured-services-grid"
              >
                {featuredServices.map((feat) => (
                  <div
                    key={feat.id}
                    className="bg-white border border-gold-200/70 p-8 rounded-3xl shadow-xs relative flex flex-col justify-between hover:border-gold-300 transition-all duration-300"
                    id={`featured-card-${feat.id}`}
                  >
                    <div>
                      {/* Highlight Tag */}
                      <span className="inline-block bg-amber-500/10 border border-amber-500/25 text-amber-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-5">
                        {feat.highlightText}
                      </span>

                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-11 h-11 bg-gold-100/50 border border-gold-100 rounded-2xl flex items-center justify-center text-gold-400">
                          <Award className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-dark">
                          {feat.name}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mb-6">
                        {feat.description}
                      </p>
                    </div>

                    {/* Benefit points checklist */}
                    <div className="pt-5 border-t border-gold-50">
                      <p className="text-xs font-mono uppercase text-gold-400 tracking-wider font-semibold mb-3">Key Surgical/Clinical Standard</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {feat.benefits.map((benefit, bidx) => (
                          <li key={bidx} className="flex items-start text-xs text-brand-dark">
                            <Check className="w-4 h-4 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Featured consultation notice */}
        <div className="mt-16 text-center" id="services-disclaimer bg-gold-50/20">
          <p className="text-[11px] sm:text-xs text-brand-muted leading-relaxed max-w-2xl mx-auto italic">
            *Please Note: High-precision minor surgeries (vitiligo grafting, skin biopsy, cyst excisions) require an in-person diagnostic consultation with Dr. Punit to evaluate tissue stability and patient safety protocols.
          </p>
        </div>

      </div>
    </section>
  );
}
