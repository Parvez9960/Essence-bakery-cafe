/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Coffee, MapPin, Sparkles, Sliders } from "lucide-react";

export default function CafeExperience() {
  return (
    <section
      id="experience"
      className="relative bg-[#161513] py-24 sm:py-32 overflow-hidden border-t border-b border-[#c5a880]/10"
    >
      {/* Absolute faint linear layout metrics */}
      <div className="absolute top-0 bottom-0 left-[20%] border-l border-white/[0.02] hidden md:block" />
      <div className="absolute top-0 bottom-0 left-[80%] border-r border-[#c5a880]/[0.03] hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Intro */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 lg:mb-20 items-baseline">
          <div className="lg:col-span-4 flex items-center space-x-3">
            <div className="w-8 h-[1px] bg-[#c5a880]/40" />
            <span className="font-mono text-xs text-[#c5a880] tracking-[0.25em] uppercase font-semibold">
              THE PHYSICAL SANCTUARY
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
              A Symphony of <span className="text-gold-gradient font-light italic">Senses</span>
            </h2>
          </div>
        </div>

        {/* Overlapping Bento Layered grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hand: Explanatory Column */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#c5a880]/80 tracking-[0.25em] uppercase flex items-center gap-2">
                <Coffee className="w-4 h-4 text-[#c5a880]" />
                THE ESPRESSO BAR LAB
              </span>
              <h3 className="font-display text-2.5xl sm:text-3.5xl text-white font-medium leading-tight">
                Where coffee chemistry meets cozy comfort.
              </h3>
              <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">
                Essence is not just a bakery—it is a sanctuary dedicated to slow-ferment bread slicing and manual coffee kinetics. Step inside our Laxmi Nagar lounge and immerse yourself in the rich aroma of fresh baking items, coupled with the soft mechanical buzz of our handcrafted espresso extraction.
              </p>
            </div>

            {/* Micro details panel list */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-[#0d0c0a] rounded-lg border border-[#c5a880]/20 text-[#c5a880]">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wider uppercase">Temperature Controlled Proofing</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed mt-0.5 font-light">
                    Our customized baking laboratory preserves specific humidity charts, securing identical, crispy caramelized outer skin texturing for each batch.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-[#0d0c0a] rounded-lg border border-[#c5a880]/20 text-[#c5a880]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wider uppercase">Mellow Wabi-Sabi Interior design</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed mt-0.5 font-light">
                    Furnished in natural dark oak tables, gold accents, and subtle spotlights, the space nurtures deep focus or delightful slow conversations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-[#0d0c0a] rounded-lg border border-[#c5a880]/20 text-[#c5a880]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white tracking-wider uppercase">Central Nagpur Coordinate</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed mt-0.5 font-light">
                    Conveniently situated offset from South Ambazari Road at Mate Chowk, serving an elite, peaceful local community.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Hand: Massive Layered Photo Showcase with Parallax offsets */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative h-[350px] sm:h-[450px] md:h-[500px] w-full flex items-center justify-center">
            
            {/* Main Center Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-4/5 h-[85%] rounded-2xl overflow-hidden shadow-2xl p-2.5 border border-white/[0.05] bg-[#0d0c0a]"
            >
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0c0a]/60 via-transparent to-transparent z-10" />
                <img
                  src="/images/essence_cafe_interior.jpg"
                  alt="Cozy elegant interior of Essence Cafe Nagpur"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none"
                />
              </div>
            </motion.div>

            {/* Overlapping floating micro photo */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute bottom-0 right-2 w-2/5 aspect-[4/3] rounded-xl overflow-hidden shadow-2xl border border-[#c5a880]/20 bg-black p-1 hidden sm:block"
            >
              <img
                src="/images/specialty_coffee_pour_over.jpg"
                alt="Finely brewed specialty coffee cup"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg"
              />
            </motion.div>

            {/* Atmospheric overlay statistics badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute top-4 left-4 p-4 rounded-xl border border-[#c5a880]/20 bg-black/90 backdrop-blur-md font-mono text-center shadow-lg"
            >
              <span className="text-2.5xl font-semibold text-[#c5a880] block leading-none">94%</span>
              <span className="text-[9px] text-white/50 uppercase tracking-widest block mt-1">Humidity Precision</span>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
