/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, MessageSquareQuote, Quote, BadgeCheck } from "lucide-react";
import { motion } from "motion/react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      id: "t1",
      author: "Mrs. A. Sharma",
      role: "Mulund East, Mumbai",
      comment: "Dr. Punit diagnosed my child's pediatric eczema with remarkable empathy. He explained the barrier rehabilitation path instead of just writing endless steroid tubes. Highly professional dermatologist.",
      rating: 5
    },
    {
      id: "t2",
      author: "Mr. V. Singhania",
      role: "Thane West",
      comment: "I went for stable vitiligo surgery and general consultations. Dr. Punit Patel takes extreme care with surgical suturing. The recovery was swift and completely seamless. Truly clinical and meticulous care.",
      rating: 5
    },
    {
      id: "t3",
      author: "Ms. Priyanka K.",
      role: "Powai, Mumbai",
      comment: "The GFC (Growth Factor Concentrate) hair sessions at Skindulge did wonders for my scalp density. No artificial promises, just clear, honest medical tracking and excellent aesthetic judgment.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white border-b border-gold-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-gold-400 font-bold mb-3">Patient Trust Records</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-brand-dark">
            Verified Treatment Experiences
          </h2>
          <p className="font-sans text-xs sm:text-sm text-brand-muted mt-3">
            Real patient reflections showing our clinical dedication and customized skin, hair, and cosmetic treatments.
          </p>
        </div>

        {/* Column layout with quote marks and premium card systems */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-cards-grid">
          {reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-brand-offwhite p-8 rounded-3xl border border-gold-100/80 hover:border-gold-300 relative group transition-all duration-300 flex flex-col justify-between"
              id={`testimonial-card-${rev.id}`}
            >
              {/* Gold Quote Watermark */}
              <div className="absolute top-6 right-8 text-gold-200/40 select-none">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              <div>
                {/* Visual Rating System */}
                <div className="flex items-center gap-1 mb-5" id={`rev-stars-${rev.id}`}>
                  {[...Array(rev.rating)].map((_, sidx) => (
                    <Star key={sidx} className="w-4 h-4 text-gold-300 fill-gold-300" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed italic mb-6">
                  “{rev.comment}”
                </p>
              </div>

              {/* Patient Profile Info */}
              <div className="pt-5 border-t border-gold-100/50 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-sm font-bold text-brand-dark">
                    {rev.author}
                  </h4>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-gold-400 mt-0.5">
                    {rev.role}
                  </p>
                </div>
                
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-500/20 px-2 py-1 rounded-md shrink-0">
                  <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Verified Case</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global review platform links */}
        <div className="mt-14 text-center" id="testimonials-links">
          <p className="text-xs text-brand-muted">
            Highly reviewed for diagnostic precision and friendly clinical counseling.
          </p>
          <div className="mt-4 flex justify-center gap-6 text-xs font-semibold text-brand-dark">
            <span className="flex items-center gap-1.5 hover:text-gold-400 transition-colors cursor-pointer">
              ★ 4.9 on Google Business Profile
            </span>
            <span className="text-gold-200">•</span>
            <span className="flex items-center gap-1.5 hover:text-gold-400 transition-colors cursor-pointer">
              ★ 100% Doctor Trust Factor on Practo
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
