/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_CATEGORIES } from "../data";
import { MenuItem } from "../types";
import { Coffee, Egg, ChefHat, Cookie, Layers, Cake, Sparkles, AlertCircle } from "lucide-react";

export default function MenuHighlights() {
  const [activeCategory, setActiveCategory] = useState("breakfast");

  // Map category IDs to specific premium icons
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "breakfast":
        return <Egg className="w-4 h-4" />;
      case "bakery":
        return <Cookie className="w-4 h-4" />;
      case "coffee":
        return <Coffee className="w-4 h-4" />;
      case "pizza":
        return <ChefHat className="w-4 h-4" style={{ transform: "rotate(45deg)" }} />;
      case "pasta":
        return <ChefHat className="w-4 h-4" />;
      case "sandwiches":
        return <Layers className="w-4 h-4" />;
      case "desserts":
        return <Cake className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const selectedCategoryData = MENU_CATEGORIES.find((cat) => cat.id === activeCategory);

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 bg-[#0d0c0a] overflow-hidden"
    >
      {/* Absolute decorative glow levels */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#c5a880]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-mono tracking-[0.4em] text-[#c5a880] uppercase block mb-3">
            EPICUREAN SELECTIONS
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-5.5xl text-white tracking-tight mb-4">
            Our Cafe <span className="text-gold-gradient font-light italic">Menu Highlights</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#c5a880]/40 mx-auto mb-5" />
          <p className="text-white/50 text-xs sm:text-sm font-light leading-relaxed">
            A handpicked curation of sourdough baking classics, specialty espresso pulls, fresh platters, and fine European confectionery ready for pick up or local delivery.
          </p>
        </div>

        {/* Dynamic Category Navigation Rail (Wrapping beautifully on all screens for maximum accessibility) */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-4 mb-12 max-w-4xl mx-auto px-4">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              id={`tab-cat-${category.id}`}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2.5 px-5.5 py-3.5 rounded-full border text-xs font-mono tracking-widest uppercase font-bold transition-all duration-300 cursor-pointer ${
                activeCategory === category.id
                  ? "bg-[#c5a880] text-[#0d0c0a] border-[#c5a880] shadow-xl shadow-[#c5a880]/20 scale-105"
                  : "border-white/20 text-white/90 hover:text-[#c5a880] hover:border-[#c5a880]/70 bg-[#161513]/90 hover:bg-[#1e1b17] backdrop-blur-md hover:shadow-md hover:shadow-black/40"
              }`}
            >
              {getCategoryIcon(category.id)}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Menu Listings Grid */}
        <AnimatePresence mode="wait">
          {selectedCategoryData && (
            <motion.div
              key={activeCategory}
              id={`menu-grid-${activeCategory}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {selectedCategoryData.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="group relative rounded-xl p-6 md:p-8 glass-morphism border border-white/[0.03] transition-all duration-500 hover:border-[#c5a880]/20 hover:bg-[#161513]/80 flex flex-col justify-between h-full"
                >
                  <div>
                    {/* Item header line: title + price */}
                    <div className="flex justify-between items-baseline gap-4 mb-3">
                      <h4 className="font-display text-lg sm:text-xl text-white font-medium tracking-wide group-hover:text-[#c5a880] transition-colors duration-300 flex items-center gap-2">
                        <span>{item.name}</span>
                        
                        {/* Interactive Sparkle highlight indicators */}
                        {item.isSignature && (
                          <span className="w-2 h-2 rounded-full bg-[#c5a880] inline-block animate-ping" />
                        )}
                      </h4>
                      <span className="font-mono text-sm sm:text-base text-[#c5a880] font-semibold tracking-wide">
                        {item.price}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-white/50 text-xs sm:text-sm font-light leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Highlights/spec line */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto text-[9px] font-mono">
                    <div className="flex items-center space-x-2">
                      {item.badge ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1e1912] border border-[#c5a880]/25 text-[#c5a880] uppercase tracking-wider font-semibold">
                          {item.badge}
                        </span>
                      ) : item.isSignature ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70 uppercase tracking-wider">
                          Signature Dish
                        </span>
                      ) : (
                        <span className="text-white/30 uppercase">DAILY EXTRACTION</span>
                      )}
                    </div>

                    <a
                      href={`https://wa.me/918668568138?text=Hello%20Essence%20Bakery!%20I%20would%20like%20to%20order%20or%20inquire%20about%20the%20%22${encodeURIComponent(item.name)}%22...`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[9px] font-mono tracking-widest text-[#c5a880]/60 hover:text-[#c5a880] uppercase font-bold group-hover:translate-x-1 duration-300 block"
                    >
                      ORDER SELECTION →
                    </a>
                  </div>

                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Diet / Custom Notice Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-14 max-w-2xl mx-auto p-4 rounded-xl border border-white/5 bg-[#161513]/40 text-center flex items-center justify-center space-x-2"
        >
          <AlertCircle className="w-4 h-4 text-[#c5a880]" />
          <p className="text-[11px] font-mono text-white/50 tracking-wider uppercase">
            Allergen Notice: Breads contain gluten. Vegan or eggless pastry options available upon custom query.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
