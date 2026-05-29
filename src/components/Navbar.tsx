/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Calendar, Phone, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  bookUrl: string;
  phone: string;
}

export default function Navbar({ bookUrl, phone }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Dr. Punit", href: "#about" },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Services", href: "#services" },
    { name: "Treatments", href: "#treatments" },
    { name: "Clinic tour", href: "#gallery" },
    { name: "FAQs", href: "#faq" },
    { name: "Location", href: "#location" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-brand-offwhite/95 backdrop-blur-md shadow-sm border-b border-gold-100/50 py-3"
            : "bg-brand-offwhite/50 backdrop-blur-xs py-5"
        }`}
        id="app-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo Group */}
            <a href="#home" className="flex flex-col group cursor-pointer focus:outline-none shrink-0" id="nav-logo">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-dark group-hover:text-gold-400 transition-colors duration-300 whitespace-nowrap">
                Skindulge
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-gold-500 mt-0.5 whitespace-nowrap">
                Clinical & Aesthetic • Dr. Punit
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-6" id="desktop-nav">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-[11px] font-bold uppercase tracking-wider text-brand-dark/85 hover:text-gold-400 transition-colors duration-200 relative group py-1 whitespace-nowrap"
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-300 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* CTAs */}
            <div className="hidden sm:flex items-center space-x-3 shrink-0">
              <a
                href={`tel:${phone}`}
                className="flex items-center text-xs font-bold text-brand-dark hover:text-gold-400 transition-colors duration-200 px-3.5 py-2.5 border border-gold-200 rounded-full whitespace-nowrap bg-white/75"
                id="header-phone-cta"
              >
                <Phone className="w-3.5 h-3.5 mr-1.5 text-gold-300" />
                Call +91 77189 02412
              </a>
              <a
                href={bookUrl}
                target="_blank"
                rel="noreferrer"
                className="shimmer-btn text-xs font-bold text-white px-5 py-2.5 rounded-full shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-1.5 focus:ring-2 focus:ring-gold-300 focus:outline-none whitespace-nowrap"
                id="header-book-cta"
              >
                <Calendar className="w-3.5 h-3.5" />
                Book Consultation
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-md text-brand-dark hover:text-gold-400 focus:outline-none"
              id="mobile-menu-toggle"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[60px] z-45 bg-brand-offwhite/98 backdrop-blur-xl border-b border-gold-100 shadow-lg xl:hidden max-h-[calc(100vh-100px)] overflow-y-auto"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-[15px] font-medium text-brand-dark/95 border-b border-gold-50 hover:bg-gold-50/50 hover:text-gold-400 rounded-lg transition-colors"
                  id={`mobile-link-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.name}
                </a>
              ))}
              
              <div className="pt-4 grid grid-cols-2 gap-3 px-2">
                <a
                  href={`tel:${phone}`}
                  className="flex items-center justify-center p-3 text-xs font-semibold border border-gold-200 rounded-full text-brand-dark bg-white hover:bg-gold-50 transition-all text-center"
                  id="mobile-phone-cta"
                >
                  <Phone className="w-4 h-4 mr-1.5 text-gold-300" />
                  Call Now
                </a>
                <a
                  href={bookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shimmer-btn flex items-center justify-center p-3 text-xs font-semibold text-white rounded-full shadow-md text-center"
                  id="mobile-book-cta"
                >
                  <Calendar className="w-4 h-4 mr-1.5" />
                  Book Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
