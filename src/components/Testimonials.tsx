/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Star, MessageSquareCode } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 bg-[#161513] overflow-hidden border-t border-[#c5a880]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Intro */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-[10px] font-mono tracking-[0.4em] text-[#c5a880] uppercase block mb-3">
            VERIFIED VOICES
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-tight mb-4">
            Loved by Nagpur’s <span className="text-gold-gradient font-light italic">Connoisseurs</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#c5a880]/40 mx-auto" />
        </div>

        {/* Testimonials Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              id={`testimonial-card-${t.id}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="flex flex-col justify-between p-8 rounded-xl glass-morphism border border-white/[0.03] hover:border-[#c5a880]/20 duration-500 transition-all h-full relative group"
            >
              {/* Giant quote mark watermark on card */}
              <div className="absolute top-4 right-6 text-6xl font-display font-black text-white/[0.02] select-none pointer-events-none group-hover:text-[#c5a880]/[0.05] duration-500">
                “
              </div>

              <div>
                {/* Five star rating metrics */}
                <div className="flex items-center space-x-1.5 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#c5a880] text-[#c5a880]" />
                  ))}
                </div>

                <p className="text-[#f2e9dc] text-sm font-light italic leading-relaxed mb-8">
                  "{t.text}"
                </p>
              </div>

              {/* Customer Author profile label */}
              <div className="pt-6 border-t border-white/5 flex items-center space-x-3 mt-auto">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#1e1912] to-[#c5a880]/30 border border-[#c5a880]/20 flex items-center justify-center text-[#c5a880] font-display font-medium text-xs">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="text-xs text-white font-semibold">
                    {t.name}
                  </h4>
                  <span className="text-[10px] font-mono text-[#c5a880]/70 tracking-wider block">
                    {t.role}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
