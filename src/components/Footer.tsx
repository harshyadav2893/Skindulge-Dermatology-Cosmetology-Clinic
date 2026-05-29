/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, Instagram, Facebook, Phone, Mail, ArrowUpCircle, Clock } from "lucide-react";

interface FooterProps {
  bookUrl: string;
}

export default function Footer({ bookUrl }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 border-t border-gold-300/10 relative" id="app-footer">
      
      {/* Dynamic CTA Finale Panel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-white/5 relative z-10" id="footer-cta-block">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-300 font-bold mb-2">Consultation Access</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-brand-offwhite leading-tight">
            Prioritize Skin Security. <br />
            Book Your Consultation Today.
          </h2>
          <p className="text-sm text-brand-offwhite/75 max-w-xl mx-auto">
            Book an appointment online with Dr. Punit Sakhare Patel for customized general medical care or targeted medical-aesthetic enhancements.
          </p>
          
          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={bookUrl}
              target="_blank"
              rel="noreferrer"
              className="shimmer-btn flex items-center justify-center font-bold text-[14px] text-white px-8 py-4 rounded-full shadow-lg"
              id="footer-action-book"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Secure Appointment Slot
            </a>
            <a
              href="tel:+917718902412"
              className="flex items-center justify-center font-bold text-[14px] text-white hover:text-gold-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold-300/50 px-8 py-4 rounded-full transition-all duration-300"
              id="footer-action-phone"
            >
              <Phone className="w-4 h-4 mr-2 text-gold-300" />
              Call Front Desk
            </a>
          </div>
        </div>
      </div>

      {/* Directory Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-start relative z-10">
        
        {/* Brand details */}
        <div className="md:col-span-4 space-y-4" id="footer-brand-column">
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-tight text-white">Skindulge</span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-gold-300 mt-1">
              Dermatology & Cosmetology clinic
            </span>
          </div>
          <p className="text-xs text-brand-offwhite/60 leading-relaxed max-w-sm">
            Clinical dermatology and aesthetic excellence matched to each patient's cellular makeup. Built by Dr. Punit Sakhare Patel (MD), in Mulund East, Mumbai.
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-2">
            <a
              href="https://www.instagram.com/skindulgeclinics/"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-offwhite hover:text-gold-300 hover:border-gold-300 transition-all duration-300"
              id="social-instagram"
              aria-label="Instagram Link"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/share/1BtsHymVfC/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-brand-offwhite hover:text-gold-300 hover:border-gold-300 transition-all duration-300"
              id="social-facebook"
              aria-label="Facebook Link"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Directory links */}
        <div className="md:col-span-4" id="footer-directory-column">
          <h4 className="font-serif text-sm font-bold text-white mb-5">Quick Access Pathways</h4>
          <ul className="grid grid-cols-2 gap-3 text-xs text-brand-offwhite/70">
            <li><a href="#home" className="hover:text-gold-300 transition-colors">Clinic Top</a></li>
            <li><a href="#about" className="hover:text-gold-300 transition-colors">Dr. Punit Patel</a></li>
            <li><a href="#why-choose-us" className="hover:text-gold-300 transition-colors">Why Skindulge</a></li>
            <li><a href="#services" className="hover:text-gold-300 transition-colors">Medical Services</a></li>
            <li><a href="#treatments" className="hover:text-gold-300 transition-colors">Aesthetics Focus</a></li>
            <li><a href="#gallery" className="hover:text-gold-300 transition-colors">Sanctuary Tour</a></li>
            <li><a href="#faq" className="hover:text-gold-300 transition-colors">FAQs</a></li>
            <li><a href="#location" className="hover:text-gold-300 transition-colors">Clinic Direction</a></li>
          </ul>
        </div>

        {/* Support contacts */}
        <div className="md:col-span-4 space-y-4" id="footer-support-column">
          <h4 className="font-serif text-sm font-bold text-white mb-2">Clinic Desk Directories</h4>
          
          <div className="text-xs text-brand-offwhite/70 space-y-2">
            <p className="flex items-center">
              <span className="w-1.5 h-1.5 bg-gold-300 rounded-full mr-2"></span>
              <span><strong>Telephone Desk:</strong> +91 77189 02412</span>
            </p>
            <p className="flex items-center">
              <span className="w-1.5 h-1.5 bg-gold-300 rounded-full mr-2"></span>
              <span><strong>Medical Email:</strong> skindulge7@gmail.com</span>
            </p>
            <p className="flex items-center">
              <span className="w-1.5 h-1.5 bg-gold-300 rounded-full mr-2"></span>
              <span><strong>Premises:</strong> Abundance Building, Mulund East</span>
            </p>
          </div>
          
          <div className="flex items-center text-[10px] text-brand-offwhite/50 font-mono" id="current-utc">
            <Clock className="w-3.5 h-3.5 mr-1.5 text-gold-300/60" />
            <span>Mon–Sun: 10:00 AM – 8:00 PM (Tuesday Closed)</span>
          </div>
        </div>

      </div>

      {/* Copy & scroll top button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-offwhite/45 relative z-10" id="footer-credits-line">
        <div>
          <span>© {currentYear} Skindulge Dermatology & Cosmetology Clinic. All rights reserved. </span>
          <span className="hidden sm:inline">|</span>
          <a href="https://www.skindulge.co.in" target="_blank" rel="noreferrer" className="hover:text-gold-300 mt-1 sm:mt-0 inline-block font-semibold"> www.skindulge.co.in</a>
        </div>
        
        <button
          onClick={handleScrollTop}
          className="flex items-center gap-1.5 hover:text-gold-300 transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/5 font-semibold focus:outline-none"
          id="btn-scroll-top"
        >
          <ArrowUpCircle className="w-4 h-4 text-gold-300" />
          <span>Return to Top</span>
        </button>
      </div>

    </footer>
  );
}
