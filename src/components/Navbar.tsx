/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coffee, Menu, X, PhoneCall, Compass, Clock, MapPin } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Story", id: "about" },
    { label: "Signature", id: "signature" },
    { label: "Ambience", id: "experience" },
    { label: "Menu", id: "menu" },
    { label: "Gallery", id: "gallery" },
    { label: "Features", id: "why-essence" },
    { label: "Address & Contact", id: "contact" }
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "py-4 bg-[#0d0c0a]/90 backdrop-blur-md border-b border-[#c5a880]/15 shadow-xl shadow-black/30" 
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            id="nav-brand"
            onClick={() => handleItemClick("hero")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#c5a880]/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-10 h-10 rounded-full border border-[#c5a880]/40 flex items-center justify-center bg-black/60 group-hover:border-[#c5a880] transition-colors duration-500">
                <Coffee className="w-5 h-5 text-[#c5a880]" />
              </div>
            </div>
            <div>
              <span className="font-display text-lg md:text-xl tracking-[0.25em] text-white font-medium uppercase transition-colors duration-300 group-hover:text-[#c5a880]">
                Essence
              </span>
              <p className="text-[9px] font-mono tracking-[0.3em] uppercase text-[#c5a880]/70 -mt-1">
                Bakery & Cafe
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-item-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`relative py-1 text-xs tracking-[0.2em] uppercase font-medium transition-colors duration-300 hover:text-[#c5a880] focus:outline-none cursor-pointer ${
                  activeSection === item.id ? "text-[#c5a880]" : "text-white/70"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#c5a880]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:+918668568138"
              id="nav-call-cta"
              className="px-5 py-2.5 rounded-full border border-[#c5a880]/30 text-[#c5a880] hover:bg-[#c5a880] hover:text-[#0d0c0a] text-xs font-mono tracking-wider font-semibold uppercase transition-all duration-300 flex items-center space-x-2"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>+91 86685 68138</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-[#c5a880]/20 text-white hover:text-[#c5a880] hover:border-[#c5a880] transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[73px] z-40 bg-[#0d0c0a] border-t border-[#c5a880]/10 flex flex-col justify-between p-8 lg:hidden"
          >
            <div className="flex flex-col space-y-5 pt-4">
              <p className="text-[10px] font-mono text-[#c5a880]/50 tracking-[0.3em] uppercase">Navigation</p>
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left text-lg font-display tracking-widest font-medium transition-colors hover:text-[#c5a880] py-2 border-b border-white/5 uppercase ${
                    activeSection === item.id ? "text-[#c5a880] pl-2" : "text-white/80"
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div className="space-y-6 pb-12">
              <div className="flex flex-col space-y-3 font-mono text-xs text-white/50">
                <div className="flex items-center space-x-3">
                  <Clock className="w-4 h-4 text-[#c5a880]" />
                  <span>8:00 AM – 11:00 PM Daily</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span>Mate Chowk, Laxmi Nagar, Nagpur</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+918668568138"
                  id="mobile-call-link"
                  className="w-full text-center py-3 bg-[#c5a880] hover:bg-[#b0946d] text-[#0d0c0a] font-mono text-xs font-bold tracking-widest uppercase rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/918668568138?text=Hello%20Essence%20Bakery,%20I%20would%20like%20to%20place%20an%20order..."
                  target="_blank"
                  rel="noreferrer"
                  id="mobile-whatsapp-link"
                  className="w-full text-center py-3 border border-[#c5a880]/30 hover:border-[#c5a880] text-[#c5a880] font-mono text-xs font-semibold tracking-widest uppercase rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  <Compass className="w-4 h-4" />
                  <span>Order WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
