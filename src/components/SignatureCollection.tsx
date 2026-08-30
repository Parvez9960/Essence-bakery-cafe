/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SIGNATURE_PRODUCTS } from "../data";
import { SignatureProduct } from "../types";
import { Sparkles, Clipboard, Check, ChevronRight, X, Heart } from "lucide-react";

export default function SignatureCollection() {
  const [selectedProduct, setSelectedProduct] = useState<SignatureProduct | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="signature"
      className="relative py-24 sm:py-32 bg-[#0d0c0a] overflow-hidden"
    >
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 mb-16 sm:mb-20">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-[1px] bg-[#c5a880]/40" />
          <span className="font-mono text-xs text-[#c5a880] tracking-[0.25em] uppercase">
            MASTERPIECE PORTFOLIO
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none">
            The Signature <span className="text-gold-gradient font-light italic">Creations</span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base max-w-md font-light leading-relaxed">
            Meticulously sculpted recipes that represent the absolute zenith of our bakery craft, combining technical precision with fine raw ingredients.
          </p>
        </div>
      </div>

      {/* Signature Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {SIGNATURE_PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              id={`signature-id-${product.id}`}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedProduct(product)}
              className="relative rounded-2xl overflow-hidden glass-morphism border border-white/[0.04] hover:border-[#c5a880]/30 shadow-xl hover:shadow-2xl hover:shadow-[#c5a880]/5 duration-500 transition-all p-3 group cursor-pointer flex flex-col justify-between"
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
            >
              {/* Product Card Top Wrapper */}
              <div>
                {/* Image layout container */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-black">
                  {/* Card Glow Border frame */}
                  <div className="absolute inset-0 border border-white/5 group-hover:border-[#c5a880]/20 rounded-xl z-20 pointer-events-none duration-500" />
                  
                  {/* Zoom Transition Overlay */}
                  <div className="absolute inset-x-0 bottom-0 top-[40%] bg-gradient-to-t from-black/90 to-transparent z-10" />
                  
                  <img
                    src="/images/Classic-Country-Sourdough.jpg"
                    alt="Classic Country Sourdough"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-1000 ease-out"
                  />

                  {/* Absolute Tag Overlay */}
                  <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#c5a880] text-[10px] font-mono tracking-widest uppercase border border-[#c5a880]/20">
                      {product.tag}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 z-20">
                    <button className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 hover:text-red-400 hover:scale-110 duration-300">
                      <Heart className="w-4 h-4 fill-transparent hover:fill-red-400" />
                    </button>
                  </div>

                  {/* Absolute price block */}
                  <div className="absolute bottom-4 right-4 z-20 bg-[#c5a880] text-[#0d0c0a] font-mono text-xs font-bold px-3.5 py-1.5 rounded-md shadow-md">
                    {product.price}
                  </div>
                </div>

                {/* Text Content Block */}
                <div className="px-3">
                  <div className="flex items-center space-x-1.5 mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#c5a880] opacity-80" />
                    <span className="text-[10px] font-mono tracking-widest text-[#c5a880] uppercase">SPECIAL RESERVE RECIPE</span>
                  </div>

                  <h3 className="font-display text-2.5xl sm:text-3xl text-white font-medium mb-3 group-hover:text-[#c5a880] transition-colors duration-300">
                    {product.name}
                  </h3>

                  <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed mb-6 block truncate md:whitespace-normal">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Bottom Specs quick view strip & Button */}
              <div className="px-3 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex space-x-4">
                  {product.details.slice(0, 2).map((det, i) => (
                    <div key={i} className="flex flex-col text-[10px] font-mono text-white/40">
                      <span>{det.label}</span>
                      <span className="text-white/80 font-medium">{det.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center space-x-1 font-mono text-[10px] tracking-widest text-[#c5a880] group-hover:translate-x-1.5 duration-300 transition-transform font-bold uppercase">
                  <span>DISCOVER SPEC</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>

            </motion.div>
          ))}

        </div>
      </div>

      {/* Artisan Product Details Modal / Drawer */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-4xl bg-[#161513] rounded-2xl overflow-hidden border border-[#c5a880]/30 shadow-2xl overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button badge */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 z-40 w-10 h-10 rounded-full bg-black/80 border border-[#c5a880]/20 flex items-center justify-center text-white/50 hover:text-white hover:border-[#c5a880] focus:outline-none transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Left Side: Large Visual Panel */}
                <div className="md:col-span-5 relative h-[250px] md:h-auto min-h-[300px] bg-black">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20 z-10" />
                  <img
                    src="/images/Artisan-Butter-Croissant.jpg"
                    alt="Artisan Butter Croissant"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Origin watermark block */}
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="px-3 py-1 rounded bg-black/60 border border-white/5 text-[#c5a880] text-[10px] font-mono uppercase tracking-widest">
                      {selectedProduct.tag}
                    </span>
                    <h4 className="font-display text-2xl text-white mt-1.5">{selectedProduct.name}</h4>
                  </div>
                </div>

                {/* Right Side: Analytical Specs & Ordering details */}
                <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.45em] text-[#c5a880] uppercase block mb-2">
                      Artisan Formulation Report
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl text-white font-medium mb-4">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-white/70 text-sm sm:text-base font-light leading-relaxed mb-6">
                      {selectedProduct.longDescription}
                    </p>

                    {/* Detailed Specifications Spec Lines */}
                    <div className="space-y-3.5 mb-8">
                      <p className="text-[10px] font-mono tracking-widest text-[#c5a880]/50 uppercase">Analysis Matrix</p>
                      
                      {selectedProduct.details.map((detail, index) => (
                        <div key={index} className="flex justify-between items-baseline py-1.5 border-b border-white/5">
                          <span className="text-xs font-mono text-white/40">{detail.label}</span>
                          <span className="text-xs font-mono text-[#f2e9dc] font-semibold text-right max-w-[70%]">
                            {detail.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ordering & Delivery Action Center */}
                  <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-baseline sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-white/40">GUEST INVITATION PRICE</span>
                      <p className="text-2xl font-mono text-[#c5a880] font-semibold">{selectedProduct.price}</p>
                    </div>

                    <a
                      href={`https://wa.me/918668568138?text=Hello%20Essence%20Bakery!%20I%20would%20like%20to%20order%20the%20signature%20%22${encodeURIComponent(selectedProduct.name)}%22...`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 bg-[#c5a880] hover:bg-[#b0946d] text-[#0d0c0a] font-mono text-xs font-bold uppercase tracking-widest rounded-lg flex items-center space-x-2 w-full sm:w-auto justify-center transition-all duration-300"
                    >
                      <span>Inquire/Order via WhatsApp</span>
                    </a>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
