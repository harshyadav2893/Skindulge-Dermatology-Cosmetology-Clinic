/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, GraduationCap, Sparkles, Building2, UserCheck, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import doctorImg from "../assets/images/female_doctor_portrait_1780044441376.png";

export default function AboutDoctor() {
  const credentials = [
    {
      icon: <GraduationCap className="w-5 h-5 text-gold-300" />,
      title: "Prestigious Academics",
      details: "MBBS from Mumbai; MD Dermatology from a prestigious medical college in Karnataka."
    },
    {
      icon: <Award className="w-5 h-5 text-gold-300" />,
      title: "9+ Years of Clinical Expertise",
      details: "Specializing in comprehensive general, pediatric, surgical, and advanced aesthetic dermatology."
    },
    {
      icon: <Building2 className="w-5 h-5 text-gold-300" />,
      title: "Eminent Clinical Background",
      details: "Extensive background with leading corporate networks: Kaya Skin Clinic, Oliva Skin Clinic, and Opal Radiant Studio."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold-300" />,
      title: "Celebrity Trusted Dermatologist",
      details: "Renowned practitioner trusted by high-profile clients across Mumbai for refined and natural aesthetic results."
    }
  ];

  const positions = [
    "Founder & Director of Skindulge Dermatology & Cosmetology Clinic",
    "Chief Dermatologist & Medical Head at Opal Radiant Studio, Mumbai",
    "Dedicated to bespoke therapies that honor clinical safety and patient confidence"
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-white border-y border-gold-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Heading */}
        <div className="text-center md:text-left max-w-3xl mb-16 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Professional Credibility</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark" id="about-heading">
            Meet Dr. Punit Sakhare Patel
          </h2>
          <p className="font-mono text-sm sm:text-base text-gold-500 mt-2 font-medium">
            MD Dermatologist, Clinical & Aesthetic Expert
          </p>
          <div className="w-20 h-0.5 bg-gold-300 mt-6 hidden md:block" />
        </div>

        {/* Content split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Portrait & Stats */}
          <div className="lg:col-span-5 relative flex flex-col items-center" id="doctor-visual-column">
            
            {/* Elegant Portrait Frame */}
            <div className="relative aspect-[3/4] w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-xl border border-gold-100">
              <img
                src={doctorImg}
                alt="Dr. Punit Sakhare Patel, MD"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                referrerPolicy="no-referrer"
                id="doctor-main-img"
              />
              {/* Gold gradient borders */}
              <div className="absolute inset-0 border border-white/20 rounded-2xl pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 via-transparent to-transparent h-1/4" />
            </div>

            {/* Float-badge representing experience */}
            <div className="absolute -bottom-6 bg-brand-dark text-white rounded-2xl p-5 shadow-2xl flex items-center gap-4 border border-gold-300/40 w-[88%] sm:w-[80%]">
              <div className="text-gold-300 font-serif text-3xl sm:text-4xl font-extrabold leading-none shrink-0" id="doctor-badge-years">
                9+
              </div>
              <div className="text-left">
                <p className="text-[12px] uppercase font-mono tracking-wider text-gold-200">Years Clinic Practice</p>
                <p className="text-[11px] text-brand-offwhite/80 mt-0.5">Trust, Precision, Safe Protocols</p>
              </div>
            </div>

          </div>

          {/* Right Column: Narrative & Credentials grids */}
          <div className="lg:col-span-7 space-y-8 lg:pt-4" id="doctor-narrative-column">
            
            {/* Short Bio Introduction */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-brand-dark italic">
                “Every skin formulation must respect the biological uniqueness of the individual.”
              </h3>
              <p className="font-sans text-sm sm:text-base leading-relaxed text-brand-muted">
                Dr. Punit Sakhare Patel combines rigorous academic medicine with a sharp intuitive eye for facial aesthetics. Renowned in Mumbai as a doctor trusted by discerning individuals, including high-profile clientele and celebrities, Dr. Punit commits herself to offering non-surgical transformations that are noticeable yet soft, natural, and harmonious.
              </p>
            </div>

            {/* Credentials Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="doctor-credentials-grid">
              {credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="bg-brand-offwhite p-5 rounded-2xl border border-gold-100/60 hover:border-gold-200/80 transition-all duration-300 group"
                  id={`cred-card-${idx}`}
                >
                  <div className="w-10 h-10 rounded-full bg-white border border-gold-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    {cred.icon}
                  </div>
                  <h4 className="font-serif text-sm font-bold text-brand-dark mb-1">{cred.title}</h4>
                  <p className="text-xs text-brand-muted leading-relaxed">{cred.details}</p>
                </div>
              ))}
            </div>

            {/* Badges/Positions list */}
            <div className="pt-4 border-t border-gold-100 space-y-3" id="doctor-positions">
              <p className="text-xs uppercase font-mono text-gold-500 tracking-wider font-semibold">Active Designations</p>
              {positions.map((item, idx) => (
                <div key={idx} className="flex items-start text-xs sm:text-sm text-brand-dark">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 mr-2.5 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
