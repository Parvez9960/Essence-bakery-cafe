/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { ChevronLeft, ChevronRight, X, Play, ZoomIn } from "lucide-react";

export default function Gallery() {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setActivePhotoIdx(index);
  };

  const closeLightbox = () => {
    setActivePhotoIdx(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((prevIdx) => (prevIdx === 0 ? GALLERY_ITEMS.length - 1 : (prevIdx ?? 0) - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((prevIdx) => (prevIdx === GALLERY_ITEMS.length - 1 ? 0 : (prevIdx ?? 0) + 1));
  };

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 bg-[#161513] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Gallery Intro Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-[1px] bg-[#c5a880]/40" />
              <span className="font-mono text-xs text-[#c5a880] tracking-[0.25em] uppercase">
                AESTHETICS GRID
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
              Witness the <span className="text-gold-gradient font-light italic">Artistry</span>
            </h2>
          </div>
          <p className="text-white/50 text-xs sm:text-sm font-light max-w-sm leading-relaxed">
            A window into our oven cycles, precise espresso extractions, organic wheat proofing baskets, and our calm, structured, tactile layout in Laxmi Nagar.
          </p>
        </div>

        {/* Masonry / Bento Grid columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[250px] md:auto-rows-[280px]">
          
          {GALLERY_ITEMS.map((item, index) => {
            // Determine sizes dynamically to generate a premium editorial layout
            let gridSpan = "lg:col-span-4";
            if (index === 0) gridSpan = "lg:col-span-8"; // Croissant banner wide
            if (index === 3) gridSpan = "lg:col-span-6"; // Pizza medium
            if (index === 4) gridSpan = "lg:col-span-6"; // Interior medium
            
            return (
              <motion.div
                key={item.id}
                id={`gallery-item-${item.id}`}
                onClick={() => openLightbox(index)}
                className={`relative rounded-xl overflow-hidden cursor-pointer group shadow-lg ${gridSpan}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                {/* Visual Image container */}
                <div className="w-full h-full relative overflow-hidden bg-[#0d0c0a]">
                  {/* Glass light overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 z-10 duration-500 transition-colors" />
                  
                  {/* Hover indicator icon */}
                  <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 z-20 duration-500 transition-all">
                    <div className="w-11 h-11 rounded-full bg-[#c5a880]/90 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg shadow-black/40">
                      <ZoomIn className="w-5 h-5 text-[#0d0c0a]" />
                    </div>
                  </div>

                  <img
                    src="/images/essence_cafe_interior.jpg"
                    alt="Essence Cafe Interior"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-101 group-hover:scale-104 transition-transform duration-1000 ease-out"
                  />

                  {/* Aesthetic Text Footer */}
                  <div className="absolute inset-x-0 bottom-0 p-6 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end">
                    <span className="font-mono text-[9px] tracking-widest text-[#c5a880] uppercase mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-display text-lg text-white font-medium group-hover:translate-x-1 duration-300 transition-transform">
                      {item.title}
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>

      {/* Immersive Lightbox Screen overlays */}
      <AnimatePresence>
        {activePhotoIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/98 flex flex-col items-center justify-between p-6 sm:p-10 select-none backdrop-blur-lg"
            onClick={closeLightbox}
          >
            {/* Top Toolbar line */}
            <div className="w-full max-w-6xl flex justify-between items-center text-white/50 font-mono text-xs z-20">
              <div>
                <span>IMAGE {activePhotoIdx + 1} OF {GALLERY_ITEMS.length}</span>
              </div>
              <button
                onClick={closeLightbox}
                className="w-10 h-10 rounded-full border border-white/10 hover:border-white flex items-center justify-center text-white hover:bg-white/5 transition-colors focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Central Media Slider frame */}
            <div className="relative w-full max-w-5xl h-[65vh] flex items-center justify-center z-10">
              
              {/* Prev Trigger */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:-left-6 w-11 h-11 rounded-full border border-white/10 hover:border-white flex items-center justify-center text-white bg-black/60 shadow-lg focus:outline-none hover:bg-white/10 transition-colors z-20 cursor-pointer"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Main Photo Visual */}
              <motion.div
                key={activePhotoIdx}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-full max-h-full rounded-lg overflow-hidden border border-white/5 shadow-2.5xl flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={GALLERY_ITEMS[activePhotoIdx].imageUrl}
                  alt={GALLERY_ITEMS[activePhotoIdx].title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[60vh] object-contain rounded"
                />
              </motion.div>

              {/* Next Trigger */}
              <button
                onClick={handleNext}
                className="absolute right-2 sm:-right-6 w-11 h-11 rounded-full border border-white/10 hover:border-white flex items-center justify-center text-white bg-black/60 shadow-lg focus:outline-none hover:bg-white/10 transition-colors z-20 cursor-pointer"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom details text box */}
            <div className="w-full max-w-4xl text-center z-20" onClick={(e) => e.stopPropagation()}>
              <span className="font-mono text-xs text-[#c5a880] tracking-widest uppercase block mb-1">
                {GALLERY_ITEMS[activePhotoIdx].category}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl text-white font-medium mb-1">
                {GALLERY_ITEMS[activePhotoIdx].title}
              </h3>
              <p className="text-white/60 text-xs font-mono">
                {GALLERY_ITEMS[activePhotoIdx].subtitle}
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
