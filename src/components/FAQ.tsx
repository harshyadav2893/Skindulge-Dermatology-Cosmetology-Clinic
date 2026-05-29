/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Plus, Minus, HelpCircle, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQItem } from "../types";

interface FAQProps {
  bookUrl: string;
}

export default function FAQ({ bookUrl }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>("q1");

  const faqs: FAQItem[] = [
    {
      id: "q1",
      question: "What skin conditions does Skindulge treat?",
      answer: "We treat a full spectrum of clinical skins issues, including acne (active breakouts), stubborn melasma, eczema, rosacea, skin allergies, fungal infections, warts, psoriasis, and vitiligo."
    },
    {
      id: "q2",
      question: "Do you offer treatment for hair loss and nail disorders?",
      answer: "Yes, absolutely. We host specialized follicle therapies targeting male/female pattern thinning, alopecia areata, and telogen effluvium using advanced GFC (Growth Factor Concentrate) hair growth systems and scalp threads. We also diagnose and manage nail conditions such as fungal infections, ingrown nails, and brittle nail plates."
    },
    {
      id: "q3",
      question: "Is pediatric dermatology available?",
      answer: "Yes, Dr. Punit Sakhare Patel specializes in pediatric dermatology. We provide gentle, highly calibrated treatment routes for baby eczema, cradle cap, viral rashes, and infant skin allergies using ultra-safe, pediatrician-trusted pharmaceuticals."
    },
    {
      id: "q4",
      question: "Do you perform skin biopsies and vitiligo surgeries?",
      answer: "Yes. As a clinical and surgical dermatologist, Dr. Punit performs diagnostic punch & excisional biopsies and stable vitiligo surgeries (miniature punch grafting and epidermal suspension) under complete surgical environments in our Mulund East clinic."
    },
    {
      id: "q5",
      question: "What aesthetic treatments do you offer?",
      answer: "Our modern aesthetic treatments include Hydrafacials, professional-grade chemical peels for skin tone restoration, laser toning, tattoo removal, microneedling (MNRF), scalp GFC, biological exosomes, non-surgical facelifts, wrinkle-relaxing botulinum injections, and skin boosters/filler injections."
    },
    {
      id: "q6",
      question: "Is laser hair reduction available?",
      answer: "Yes. We offer painless USFDA-cleared Laser Hair Reduction designed specifically to protect and operate safely on Indian skin types, yielding clean, hair-free skin across the face, limbs, or body."
    },
    {
      id: "q7",
      question: "Do you provide acne and acne scar treatment?",
      answer: "Yes. We specialize in comprehensive scar remodelling. Based on scar severity (rolling, boxcar, icepick), Dr. Punit blends physical subcision, TCA Cross, Microneedling Fractional Radiofrequency (MNRF), and customized medical peeling."
    },
    {
      id: "q8",
      question: "What are the clinic timings?",
      answer: "Skindulge Clinic is open from Monday to Sunday from 10:00 AM – 8:00 PM. Please note that the clinic is closed on Tuesdays."
    },
    {
      id: "q9",
      question: "Where is the clinic located in Mulund East?",
      answer: "We are situated on 90 Feet Road at Office No. 104 & 105, 1st Floor, Abundance Building, Mulund (East), Mumbai - 400081 (Opposite premium local landmarks)."
    },
    {
      id: "q10",
      question: "How can I book an appointment?",
      answer: "You can book easily by clicking the primary 'Book Consultation' action buttons to join our digital book queue, or by calling our desk team directly at +91 7718902412."
    }
  ];

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FCFAF7] border-b border-gold-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Patient Intelligence</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-dark">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-xs sm:text-sm text-brand-muted mt-3">
            In-depth, direct answers concerning medical standards, billing scopes, locations, and surgical timings.
          </p>
        </div>

        {/* Accordion Column */}
        <div className="space-y-4" id="faq-accordion-group">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border rounded-2xl border-gold-100 overflow-hidden transition-all duration-300"
                id={`faq-item-box-${faq.id}`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => handleToggle(faq.id)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus:ring-1 focus:ring-gold-300"
                  id={`faq-trigger-${faq.id}`}
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-brand-dark pr-4 group-hover:text-gold-500 transition-colors">
                    {faq.question}
                  </span>
                  <span className="shrink-0 p-1 bg-gold-50 border border-gold-100 rounded-lg text-gold-400">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {/* Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 pt-0 border-t border-gold-50 text-xs sm:text-sm text-brand-muted leading-relaxed" id={`faq-answer-block-${faq.id}`}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick Booking Callout block centered beneath FAQ */}
        <div className="mt-14 bg-white border border-gold-100 p-6 rounded-2xl text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <HelpCircle className="w-5 h-5 text-gold-400 shrink-0" />
            <p className="text-xs text-brand-muted leading-relaxed">
              Have a deeper clinical inquiry or urgent trauma? Our diagnostic medical team is here to assist.
            </p>
          </div>
          <a
            href={bookUrl}
            target="_blank"
            rel="noreferrer"
            className="shimmer-btn text-xs font-bold text-white px-5 py-2.5 rounded-full shadow-sm flex items-center gap-1 shrink-0"
            id="faq-cta-booking"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Private Consultation
          </a>
        </div>

      </div>
    </section>
  );
}
