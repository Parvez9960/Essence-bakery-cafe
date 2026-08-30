/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Coffee, MapPin, Mail, Sparkles, Heart } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0c0a] border-t border-white/[0.04] pt-20 pb-12 relative overflow-hidden">
      
      {/* Decorative luxury faint bottom watermark backdrop */}
      <div className="absolute bottom-[2%] left-1/2 -translate-x-1/2 font-display text-[9rem] sm:text-[12rem] font-bold text-white/[0.015] select-none pointer-events-none tracking-widest uppercase">
        ESSENCE
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 pb-16 border-b border-white/5">
        
        {/* Brand visual coordinates - 5 Columns */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate("hero")}>
            <div className="w-9 h-9 rounded-full border border-[#c5a880]/40 flex items-center justify-center bg-black">
              <Coffee className="w-4 h-4 text-[#c5a880]" />
            </div>
            <div>
              <span className="font-display text-lg tracking-[0.2em] text-white uppercase font-bold">
                Essence
              </span>
              <p className="text-[8px] font-mono tracking-widest uppercase text-[#c5a880] -mt-1">
                Bakery & Cafe
              </p>
            </div>
          </div>

          <p className="text-white/40 text-xs tracking-wide font-light max-w-sm leading-relaxed">
            Uncompromising artisan baking, wild slow fermentation chemistry, and specialty estate-roasted coffee brewed daily. Located in central Laxmi Nagar, Nagpur.
          </p>

          <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-[#c5a880]">
            <Sparkles className="w-4 h-4" />
            <span>ESTABLISHED 2026 // NAGPUR, IN</span>
          </div>
        </div>

        {/* Cafe Coordinates Links - 3 Columns */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-[10px] font-mono text-white/40 tracking-[0.2em] uppercase font-bold">
            CAFE MENU EXPLORE
          </h4>
          <ul className="space-y-2.5 text-xs font-light text-white/60">
            <li>
              <button onClick={() => onNavigate("about")} className="hover:text-[#c5a880] tracking-wide transition-colors cursor-pointer text-left focus:outline-none">
                Our Fermentation Story
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("signature")} className="hover:text-[#c5a880] tracking-wide transition-colors cursor-pointer text-left focus:outline-none">
                Signature Viennoiserie
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("menu")} className="hover:text-[#c5a880] tracking-wide transition-colors cursor-pointer text-left focus:outline-none">
                Epicurean Cafe Menu
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("gallery")} className="hover:text-[#c5a880] tracking-wide transition-colors cursor-pointer text-left focus:outline-none">
                Aesthetics Grid
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("contact")} className="hover:text-[#c5a880] tracking-wide transition-colors cursor-pointer text-left focus:outline-none">
                Coordinates & FAQ
              </button>
            </li>
          </ul>
        </div>

        {/* Operation hours schedule - 4 Columns */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-[10px] font-mono text-white/40 tracking-[0.2em] uppercase font-bold">
            CAFE CALENDAR HOURS
          </h4>
          <div className="space-y-2 font-mono text-xs text-white/60">
            <div className="flex justify-between py-1 border-b border-white/5">
              <span>MONDAY - SUNDAY</span>
              <span className="text-[#c5a880] font-semibold">8:00 AM – 11:00 PM</span>
            </div>
            <div className="flex justify-between py-1 border-b border-white/5">
              <span>KITCHEN LAST CALL</span>
              <span>10:30 PM DAILY</span>
            </div>
          </div>
          <p className="text-[10px] text-white/30 leading-relaxed font-light mt-4">
            * We follow strict waste reduction policies. Fresh items are baked in micro batches and may sell out early. Pre-ordering sourdough bread is advised.
          </p>
        </div>

      </div>

      {/* Copy footer line */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 text-center flex flex-col md:flex-row items-center justify-between text-[11px] font-mono text-white/30 gap-4">
        <div>
          <span>© {currentYear} ESSENCE BAKERY & CAFE. ALL RIGHTS RESERVED.</span>
        </div>
        <div className="flex items-center space-x-1.5 justify-center">
          <span>Crafted for Nagpur</span>
          <Heart className="w-3.5 h-3.5 text-[#c5a880] fill-[#c5a880]" />
          <span>with Slow Food Respect</span>
        </div>
      </div>

    </footer>
  );
}
