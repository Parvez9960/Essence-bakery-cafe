/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ACCORDION_FAQS } from "../data";
import { 
  MapPin, Phone, Clock, Mail, MessageSquare, Compass, 
  ChevronDown, ChevronUp, Send, CheckCircle2, Globe 
} from "lucide-react";

export default function Contact() {
  const [faqExpanded, setFaqExpanded] = useState<number | null>(null);
  
  // Custom contact form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMsg, setFormMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setFaqExpanded(faqExpanded === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formMsg) return;
    
    setIsSubmitting(true);
    // Simulate luxury API transmit
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormName("");
      setFormEmail("");
      setFormMsg("");
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#0d0c0a] overflow-hidden"
    >
      {/* Decorative vertical gold hairline coordinates */}
      <div className="absolute top-0 bottom-0 left-[10%] border-l border-white/[0.02] hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[15%] border-r border-[#c5a880]/[0.02] hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core Layout Split: Contacts on Left, Form/FAQ on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Coordinates & Embedded Google Map (5 columns) */}
          <div className="lg:col-span-5 space-y-10">
            
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-[1px] bg-[#c5a880]/40" />
                <span className="font-mono text-xs text-[#c5a880] tracking-[0.25em] uppercase">
                  THE COORDINATES
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-white tracking-tight leading-none mb-6">
                Locate the <span className="text-gold-gradient font-light italic">Essence</span>
              </h2>
              <p className="text-white/50 text-xs sm:text-sm font-light leading-relaxed">
                We are nestled warmly in Nagpur, Maharashtra. Visit our offline space for roasted pour-overs, crusty hot artisan sourdough bread, and cozy spaces.
              </p>
            </div>

            {/* List Details card */}
            <div className="space-y-6 p-6 rounded-xl border border-white/[0.04] bg-[#161513]/60">
              
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-widest">VISIT CAFE</h4>
                  <p className="text-sm text-[#f2e9dc] font-light mt-1.5 leading-relaxed">
                    House 1, Mate Chowk, Madhav Nagar,<br />
                    South Ambazari Road, Laxmi Nagar,<br />
                    Nagpur, Maharashtra, PIN 440022
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 pt-4 border-t border-white/5">
                <Phone className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-widest">DIRECT VOICE LINES</h4>
                  <a href="tel:+918668568138" className="text-sm text-[#f2e9dc] hover:text-[#c5a880] font-mono transition-colors block mt-1.5">
                    +91 86685 68138
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 pt-4 border-t border-white/5">
                <Clock className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-widest">SERVICE CALENDAR HOURS</h4>
                  <p className="text-sm text-[#f2e9dc] font-light mt-1.5">
                    Daily: 8:00 AM – 11:00 PM
                  </p>
                </div>
              </div>

            </div>

            {/* Embed Map and CTA actions */}
            <div className="space-y-4">
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#c5a880]/20 shadow-xl bg-black">
                {/* Embed Map setup using official coordinates for Laxmi Nagar path Nagpur */}
                <iframe 
                  title="Essence Bakery Google Map Nagpur"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.4390558113404!2d79.0573193!3d21.1349071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0fa6bdf3b5d%3A0xe726f1c49495efcb!2sMate%20Chowk%2C%20Laxmi%20Nagar%2C%20Nagpur%2C%20Maharashtra%20440022!5e0!3m2!1sen!2sin!4v1718535002010!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%) brightness(95%)" }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Direct interactive contact action splits */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="tel:+918668568138"
                  id="direct-call-now-action"
                  className="py-3.5 px-4 text-center rounded-lg bg-[#c5a880] hover:bg-[#b0946d] text-[#0d0c0a] font-mono text-xs font-bold leading-none tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Cafe Now</span>
                </a>
                
                <a
                  href="https://wa.me/918668568138?text=Hello%20Essence%20Bakery,%20I'd%20like%20to%20place%20an%20order%20for%20fresh%20pastries/bread..."
                  target="_blank"
                  rel="noreferrer"
                  id="direct-whatsapp-chat-action"
                  className="py-3.5 px-4 text-center rounded-lg border border-[#c5a880]/30 hover:border-[#c5a880] text-[#c5a880] hover:bg-white/5 font-mono text-xs font-semibold leading-none tracking-widest uppercase transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Shop WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Custom Form & Analytical FAQ Accordions (7 columns) */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* The contact form box */}
            <div className="p-8 sm:p-10 rounded-2xl glass-morphism border border-white/[0.04] relative">
              <h3 className="font-display text-2xl text-white mb-6 font-medium">
                Inquire & <span className="text-gold-gradient font-light italic">Connect</span>
              </h3>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleFormSubmit} 
                    className="space-y-5"
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                          YOUR FULL NAME *
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Lord Sandwich"
                          className="w-full bg-[#0d0c0a] border border-white/10 hover:border-white/20 focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] rounded-lg px-4 py-3.5 text-xs text-white placeholder-white/20 outline-none transition-all font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                          EMAIL ADDRESS *
                        </label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="client@luxury.com"
                          className="w-full bg-[#0d0c0a] border border-white/10 hover:border-white/20 focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] rounded-lg px-4 py-3.5 text-xs text-white placeholder-white/20 outline-none transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                        SELECT SUBJECT
                      </label>
                      <select className="w-full bg-[#0d0c0a] border border-white/10 focus:border-[#c5a880] rounded-lg px-4 py-3.5 text-xs text-white outline-none font-sans">
                        <option value="catering">Premium Event / Catering Inquiry</option>
                        <option value="reservation">Private Table Coordinates Selection</option>
                        <option value="feedback">Gastronomy Workshop Booking</option>
                        <option value="general">Bespoke Holiday Gift Loaves</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1.5">
                        SPECIFIC DETAILS / INQUIRY DETAILS *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formMsg}
                        onChange={(e) => setFormMsg(e.target.value)}
                        placeholder="Detail your request..."
                        className="w-full bg-[#0d0c0a] border border-white/10 hover:border-white/20 focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] rounded-lg px-4 py-3.5 text-xs text-white placeholder-white/20 outline-none transition-all font-sans resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-white/5 hover:bg-[#c5a880]/10 border border-[#c5a880]/30 hover:border-[#c5a880] text-[#c5a880] font-mono text-xs font-bold uppercase tracking-widest rounded-lg flex items-center justify-center space-x-2 cursor-pointer transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>TRANSMITTING DETAILS...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>SEND SECURE ENGINES MESSAGE</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#c5a880]/10 border border-[#c5a880] flex items-center justify-center mx-auto text-[#c5a880]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="max-w-md mx-auto">
                      <h4 className="font-display text-2xl text-white font-medium mb-2">Details Successfully Transmitted</h4>
                      <p className="text-white/50 text-xs leading-relaxed">
                        Thank you. Our luxury hospitality concierge team will audit your request and reach out coordinates within 4 business hours.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-white/10 text-white/50 text-xs font-mono tracking-widest uppercase hover:text-[#c5a880] transition-colors"
                    >
                      Write Another Inquiry
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* The Accordion FAQ sections to finalize premium content */}
            <div className="space-y-4">
              <h3 className="font-display text-2.5xl text-white font-medium pl-2">
                Frequently Asked <span className="text-gold-gradient font-light italic">Questions</span>
              </h3>

              <div id="faq-accordion-group" className="space-y-3">
                {ACCORDION_FAQS.map((faq, index) => {
                  const isOpen = faqExpanded === index;
                  return (
                    <div
                      key={index}
                      id={`faq-item-${index}`}
                      className="rounded-xl border border-white/[0.04] bg-[#161513]/50 overflow-hidden duration-300 transition-colors"
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full p-5 flex justify-between items-center text-left focus:outline-none text-[#fafcfb] hover:text-[#c5a880]"
                      >
                        <span className="font-display text-base font-semibold tracking-wide sm:text-lg">
                          {faq.question}
                        </span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-[#c5a880]" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-5 pb-6 pt-1 text-xs text-white/50 leading-relaxed font-light border-t border-white/5">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
