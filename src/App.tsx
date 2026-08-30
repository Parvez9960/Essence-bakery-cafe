/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScrollAnimation from "./components/ScrollAnimation";
import About from "./components/About";
import SignatureCollection from "./components/SignatureCollection";
import CafeExperience from "./components/CafeExperience";
import MenuHighlights from "./components/MenuHighlights";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState("hero"); // Valid pages: "hero", "signature", "experience", "menu", "gallery", "why-essence", "contact"
  const [activeSection, setActiveSection] = useState("hero");
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  // High-performance custom Scroll Spy Engine - active only on the home/hero page
  useEffect(() => {
    if (currentPage !== "hero") return;

    const handleScroll = () => {
      const sections = ["hero", "about"];
      const scrollPosition = window.scrollY + window.innerHeight / 2.5;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  // Handle route transition and smooth scrolling to anchors
  const handleNavigate = (id: string) => {
    if (id === "hero") {
      setCurrentPage("hero");
      setActiveSection("hero");
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } else if (id === "about") {
      if (currentPage !== "hero") {
        setPendingScrollId("about");
        setCurrentPage("hero");
        setActiveSection("about");
      } else {
        const element = document.getElementById("about");
        if (element) {
          const offset = 76;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
          setActiveSection("about");
        }
      }
    } else {
      setCurrentPage(id);
      setActiveSection(id);
    }
  };

  // Perform scroll to anchor on home page transition
  useEffect(() => {
    if (currentPage === "hero" && pendingScrollId) {
      const timer = setTimeout(() => {
        const element = document.getElementById(pendingScrollId);
        if (element) {
          const offset = 76;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
        setPendingScrollId(null);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [currentPage, pendingScrollId]);

  // Scroll to top automatically when navigating to any dedicated sub-page
  useEffect(() => {
    if (!pendingScrollId) {
      window.scrollTo(0, 0);
    }
  }, [currentPage]);

  // Render content of dedicated page
  const renderPageContent = () => {
    switch (currentPage) {
      case "hero":
        return (
          <>
            {/* Full-screen Cinematic Hero Section */}
            <Hero 
              onExploreMenu={() => handleNavigate("menu")} 
              onVisitCafe={() => handleNavigate("contact")} 
            />

            {/* Premium Scroll-Driven Frame Animation Section */}
            <ScrollAnimation />

            {/* Narrative Chronicling Craft Culture */}
            <About />
          </>
        );
      case "signature":
        return (
          <div className="pt-20">
            {/* 3D-feeling Artisan Masterpiece Portfolio */}
            <SignatureCollection />
          </div>
        );
      case "experience":
        return (
          <div className="pt-20">
            {/* Senses and Physical Sanctuary Ambience */}
            <CafeExperience />
          </div>
        );
      case "menu":
        return (
          <div className="pt-20">
            {/* Dynamic Glassmorphic Tab Categories Menu */}
            <MenuHighlights />
          </div>
        );
      case "gallery":
        return (
          <div className="pt-20">
            {/* Editorial Aesthetics Masonry Gallery */}
            <Gallery />
          </div>
        );
      case "why-essence":
        return (
          <div className="pt-20">
            {/* Uncompromising Standards why choose us bento cards */}
            <WhyChooseUs />
            
            {/* Reviews of Nagpur Guest Connoisseurs */}
            <Testimonials />
          </div>
        );
      case "contact":
        return (
          <div className="pt-20">
            {/* Direct WhatsApp Orders, Call line, FAQ Accordion & custom Google Map */}
            <Contact />
          </div>
        );
      default:
        return (
          <>
            <Hero 
              onExploreMenu={() => handleNavigate("menu")} 
              onVisitCafe={() => handleNavigate("contact")} 
            />
            <About />
          </>
        );
    }
  };

  return (
    <div className="smooth-scroll-container min-h-screen bg-[#0d0c0a] text-white selection:bg-[#c5a880] selection:text-[#0d0c0a]">
      {/* Luxury Sticky floating header coordinates */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* Main Page Layout Layers */}
      <main className="relative overflow-hidden min-h-[calc(100vh-76px)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Luxury branded structural footer credits */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
