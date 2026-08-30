/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Clock, ShieldAlert, Sparkles, Coffee, Heart, Leaf } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Clock className="w-5 h-5 text-[#c5a880]" />,
      title: "Freshly Baked Daily",
      description: "Our ovens fire by 4:00 AM daily. We bake pastries and sourdough bread in tiny, micro-batches to guarantee every customer enjoys peak crackle and texture."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#c5a880]" />,
      title: "Artisan Sourdough Expertise",
      description: "Our sourdough is naturally leavened over 24-48 hours. No chemical yeasts or accelerators—just standard, slow wild bacteria that make each loaf premium and light."
    },
    {
      icon: <Coffee className="w-5 h-5 text-[#c5a880]" />,
      title: "Premium Coffee Selection",
      description: "Sourcing certified, single-origin micro-lots from sustainable shade-grown estates in Chikmagalur. Custom-roasted and precisely extracted."
    },
    {
      icon: <Leaf className="w-5 h-5 text-[#c5a880]" />,
      title: "Quality Ingredients Only",
      description: "We use stoneground, wholeorganic flours, dry butter, and premium cocoa. Zero artificial preservatives, bleach, or additives."
    },
    {
      icon: <Heart className="w-5 h-5 text-[#c5a880]" />,
      title: "Warm Cafe Experience",
      description: "Designed around a warm wabi-sabi minimalist layout. It is a relaxing, aesthetic physical sanctuary located in the heart of Laxmi Nagar, Nagpur."
    }
  ];

  return (
    <section
      id="why-essence"
      className="relative py-24 sm:py-32 bg-[#0d0c0a] overflow-hidden"
    >
      {/* Absolute background accent line */}
      <div className="absolute top-[40%] right-0 w-[500px] h-[500px] bg-[#c5a880]/3 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Horizontal Intro Line */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 lg:mb-24 items-baseline">
          <div className="lg:col-span-4 flex items-center space-x-3">
            <div className="w-8 h-[1px] bg-[#c5a880]/40" />
            <span className="font-mono text-xs text-[#c5a880] tracking-[0.25em] uppercase font-semibold">
              THE ESSENCE PROTOCOL
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl md:text-5.5xl text-white tracking-tight leading-none">
              Why our bakes represent <br />
              <span className="text-gold-gradient font-light italic">uncompromising standard</span>
            </h2>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feat, index) => (
            <motion.div
              key={index}
              id={`feature-card-${index}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6, borderColor: "rgba(197, 168, 128, 0.25)" }}
              className="group relative rounded-xl p-8 bg-[#161513]/70 border border-white/[0.04] transition-all duration-300 hover:bg-[#161513] flex flex-col justify-between"
            >
              <div>
                {/* Icon Plate */}
                <div className="w-10 h-10 rounded-lg border border-[#c5a880]/15 flex items-center justify-center bg-[#0d0c0a] group-hover:border-[#c5a880] duration-300 transition-colors mb-6">
                  {feat.icon}
                </div>

                <h3 className="font-display text-lg sm:text-xl text-white font-medium mb-3 group-hover:text-[#c5a880] transition-colors duration-300">
                  {feat.title}
                </h3>

                <p className="text-white/50 text-xs sm:text-sm font-light leading-relaxed">
                  {feat.description}
                </p>
              </div>

              {/* Minimal geometric bottom flourish */}
              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-white/30 group-hover:text-[#c5a880]/50 duration-300">
                <span>VERIFIABLE ELEMENT</span>
                <span>// 0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
