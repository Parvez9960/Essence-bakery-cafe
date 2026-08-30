/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BRAND_STORY } from "../data";
import { Sparkles, Calendar, BookOpen, Clock } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#161513] overflow-hidden border-t border-[#c5a880]/10"
    >
      {/* Absolute faint background watermarks to establish the artisan mood */}
      <div className="absolute top-1/4 right-[2%] text-[15rem] font-display font-bold text-[#c5a880]/[0.01] pointer-events-none select-none select-words leading-none">
        SLOW
      </div>
      <div className="absolute bottom-1/4 left-[2%] text-[15rem] font-display font-light italic text-[#c5a880]/[0.015] pointer-events-none select-none select-words leading-none">
        Bake
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Subtitle Frame */}
        <div id="about-intro" className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 lg:mb-24 items-baseline">
          <div className="lg:col-span-4 flex items-center space-x-3">
            <div className="w-8 h-[1px] bg-[#c5a880]/40" />
            <span className="font-mono text-xs text-[#c5a880] tracking-[0.25em] uppercase font-semibold">
              OUR CHRONICLE
            </span>
          </div>
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight"
            >
              The beautiful obsession of <br />
              <span className="text-gold-gradient font-light italic">patience & fermentation</span>
            </motion.h2>
          </div>
        </div>

        {/* Narrative & Image Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Visual Sourdough Reveal Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-2xl overflow-hidden border border-[#c5a880]/20 bg-[#0d0c0a] p-3 shadow-2xl"
            >
              {/* Image with subtle hover zoom */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden group">
                <div className="absolute inset-0 bg-black/30 z-10" />
                <img
                  src="/images/sourdough_display.jpg"
                  alt="Finely baked artisan country sourdough bread"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-1000"
                />
              </div>

              {/* Caption Overlay */}
              <div className="p-4 bg-transparent">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="font-display text-white text-lg font-medium">Country Sourdough Spec</span>
                  <span className="font-mono text-xs text-[#c5a880]">Batch No. 04</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-[10px] font-mono text-white/50">
                  <div>
                    <span className="block text-white">80% Hydration</span>
                    <span>Air Cell Profile</span>
                  </div>
                  <div>
                    <span className="block text-white">Cold Retarded</span>
                    <span>24h Ripening</span>
                  </div>
                  <div>
                    <span className="block text-white">Stoneground</span>
                    <span>Wheat Culture</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative philosophy and detail bento list */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-xl sm:text-2xl text-[#f2e9dc] font-light leading-relaxed mb-6 italic"
            >
              "{BRAND_STORY.philosophy}"
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white/60 text-sm sm:text-base tracking-wide font-light leading-relaxed mb-10"
            >
              {BRAND_STORY.narrative}
            </motion.p>

            {/* Micro Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 lg:gap-6 border-t border-[#c5a880]/15 pt-8">
              {BRAND_STORY.details.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="flex flex-col"
                >
                  <span className="font-display text-white text-base sm:text-lg font-medium mb-1">
                    {item.title}
                  </span>
                  <span className="text-xs text-white/50 leading-relaxed font-light">
                    {item.desc}
                  </span>
                </motion.div>
              ))}
            </div>
            
            {/* Callout Info Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 p-4 rounded-xl bg-[#0d0c0a]/50 border border-white/5 flex items-start space-x-3.5 max-w-lg"
            >
              <div className="p-2 rounded-lg bg-[#1e1912] border border-[#c5a880]/20 text-[#c5a880] shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white uppercase tracking-wider">Nagpur's Fresh Daily Baker Routine</p>
                <p className="text-11px text-white/50 leading-relaxed mt-0.5 font-light">
                  Our ovens fire up by 4:00 AM every single morning. We bake until early noon to assure that only peak freshness arrives on your table at Mate Chowk.
                </p>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
