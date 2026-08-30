/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Compass, Sparkles, ArrowDown, MapPin } from "lucide-react";

interface HeroProps {
  onExploreMenu: () => void;
  onVisitCafe: () => void;
}

export default function Hero({ onExploreMenu, onVisitCafe }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Parallax states for mouse tilt
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rX: 0, rY: 0 });

  // Spring animations for ultra-smooth 3D card tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  // Map mouse speeds to subtle rotation and translation
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const translateCardX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const translateCardY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);

  // Handle ambient parallax mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normalizedX = (e.clientX / innerWidth) - 0.5;
      const normalizedY = (e.clientY / innerHeight) - 0.5;
      
      x.set(normalizedX);
      y.set(normalizedY);
      
      setMousePosition({ x: normalizedX * 30, y: normalizedY * 30 });
      setTilt({
        rX: normalizedY * 15,
        rY: -normalizedX * 15
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  // HTML5 Canvas for real-time specialty coffee steam and flour dust sparkles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      size: number;
      type: "steam" | "sparkle";
      growth: number;

      constructor() {
        this.type = Math.random() > 0.85 ? "sparkle" : "steam";
        this.reset();
        // pre-distribute down the screen initially
        if (canvas) {
          this.y = Math.random() * canvas.height;
        }
      }

      reset() {
        if (!canvas) return;
        this.x = Math.random() * canvas.width;
        
        if (this.type === "steam") {
          // Source steam from lower central third (representing espresso machine / coffee cups)
          this.x = (canvas.width * 0.45) + Math.random() * (canvas.width * 0.1);
          this.y = canvas.height - 20;
          this.vx = (Math.random() - 0.5) * 0.6;
          this.vy = -1.2 - Math.random() * 1.5;
          this.size = 2 + Math.random() * 3;
          this.alpha = 0.05 + Math.random() * 0.15;
          this.growth = 0.15;
        } else {
          // Sparkles floating beautifully all around
          this.x = Math.random() * canvas.width;
          this.y = canvas.height * 0.2 + Math.random() * (canvas.height * 0.7);
          this.vx = (Math.random() - 0.5) * 0.3;
          this.vy = -0.3 - Math.random() * 0.5;
          this.size = 0.5 + Math.random() * 1.5;
          this.alpha = 0.1 + Math.random() * 0.4;
          this.growth = 0;
        }
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.type === "steam") {
          this.size += this.growth;
          this.alpha -= 0.0018;
        } else {
          // shimmer effect
          this.alpha += (Math.random() - 0.5) * 0.1;
          this.alpha = Math.max(0, Math.min(this.alpha, 0.7));
        }

        // constraints
        if (this.y < 0 || this.alpha <= 0 || (this.x < 0 || this.x > (canvas?.width || 0))) {
          this.reset();
        }
      }

      draw(cContext: CanvasRenderingContext2D) {
        cContext.save();
        if (this.type === "steam") {
          const grad = cContext.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
          grad.addColorStop(0, `rgba(229, 213, 192, ${this.alpha * 0.8})`);
          grad.addColorStop(0.5, `rgba(197, 168, 128, ${this.alpha * 0.3})`);
          grad.addColorStop(1, "rgba(13, 12, 10, 0)");
          cContext.fillStyle = grad;
          cContext.beginPath();
          cContext.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          cContext.fill();
        } else {
          // sparkle glow
          cContext.shadowBlur = 10;
          cContext.shadowColor = "#c5a880";
          cContext.fillStyle = `rgba(242, 233, 220, ${this.alpha})`;
          cContext.beginPath();
          cContext.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          cContext.fill();
        }
        cContext.restore();
      }
    }

    const maxParticles = 60;
    const particles: Particle[] = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw a subtle warm linear light wash on canvas background
      const wash = ctx.createRadialGradient(
        canvas.width * 0.5, canvas.height * 0.8, 10,
        canvas.width * 0.5, canvas.height * 0.8, canvas.width * 0.5
      );
      wash.addColorStop(0, "rgba(30, 25, 18, 0.25)");
      wash.addColorStop(1, "rgba(13, 12, 10, 0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-[#0d0c0a] flex items-center overflow-hidden pt-20 px-6 sm:px-12 md:px-16"
    >
      {/* Dynamic particles / steaming coffee effect level */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* Decorative vertical gold hairline coordinates to look like an ultra-luxe brand */}
      <div className="absolute top-0 bottom-0 left-[6%] border-l border-white/[0.03] hidden md:block z-0" />
      <div className="absolute top-0 bottom-0 right-[6%] border-r border-[#c5a880]/[0.05] hidden md:block z-0" />

      {/* Hero Body Grid */}
      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-20">
        
        {/* Left Typography Column: 7 Columns */}
        <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-8">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#1e1912] border border-[#c5a880]/20 mb-6"
          >
            <Sparkles className="w-4.5 h-4.5 text-[#c5a880] animate-pulse" />
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-[#e5d5c0] uppercase font-medium">
              LUXURY BAKERY & SPECIALTY ROASTER • NAGPUR
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7.5xl leading-[1.05] text-white tracking-tight mb-6"
          >
            Handcrafted <br />
            <span className="text-gold-gradient font-light">Artisan Bakery</span> <br />
            <span className="font-light italic">& Specialty Coffee</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-white/60 text-sm sm:text-base md:text-lg tracking-wide max-w-xl font-light mb-8 leading-relaxed"
          >
            The slower the fermentation, the deeper the flavor. Welcome to Essence-Nagpur’s premium sanctuary for crust, crumb, and masterfully roasted micro-lots.
          </motion.p>

          {/* Call to actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-explore-menu-btn"
              onClick={onExploreMenu}
              className="px-8 py-4 rounded-full bg-[#c5a880] hover:bg-[#b0946d] text-[#0d0c0a] text-xs font-mono tracking-widest uppercase font-bold transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-[#c5a880]/10 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Compass className="w-4.5 h-4.5" />
              <span>Explore Menu</span>
            </button>
            
            <button
              id="hero-visit-cafe-btn"
              onClick={onVisitCafe}
              className="px-8 py-4 rounded-full border border-white/20 hover:border-[#c5a880] hover:text-[#c5a880] text-white text-xs font-mono tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer bg-[#0d0c0a]/50"
            >
              <MapPin className="w-4.5 h-4.5" />
              <span>Visit Laxmi Nagar Cafe</span>
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 hidden md:flex items-center space-x-4 font-mono text-[10px] tracking-widest uppercase text-white/40"
          >
            <span>BATCH 24-HOUR FERMENT</span>
            <span>•</span>
            <span>CHIKMAGALUR ORIGIN</span>
            <span>•</span>
            <span>CRAFTED DAILY</span>
          </motion.div>
        </div>

        {/* Right Product Spotlight Image Column: 5 Columns with Parallax Tilt/Depth */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative h-[380px] sm:h-[480px] lg:h-[550px] w-full">
          
          <motion.div
            style={{ 
              rotateX, 
              rotateY, 
              x: translateCardX, 
              y: translateCardY,
              transformStyle: "preserve-3d" 
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[380px] h-full rounded-2xl overflow-hidden glass-morphism border border-[#c5a880]/20 shadow-2xl shadow-black/80 flex items-center justify-center p-3 select-none"
          >
            {/* Embedded Luxury Geometric Back-drop framing */}
            <div className="absolute inset-4 rounded-xl border border-[#c5a880]/10 pointer-events-none z-10" />
            
            {/* The Luxury Image Canvas */}
            <div className="relative w-full h-full rounded-xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10 z-10 transition-opacity duration-500" />
              
              <img
                src="/images/essence_bakery_hero.jpg"
                alt="Flaky golden croissants"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-transform duration-1000 ease-out"
              />

              {/* Float badge overlays on top layer */}
              <div className="absolute bottom-6 left-6 z-20 flex flex-col" style={{ transform: "translateZ(30px)" }}>
                <span className="font-mono text-[9px] tracking-[0.3em] text-[#c5a880] uppercase block mb-1">
                  Daily Golden Viennoiserie
                </span>
                <span className="font-display text-2.5xl text-white tracking-wide">
                  Signature Croissant
                </span>
              </div>
              
              <div className="absolute bottom-6 right-6 z-20" style={{ transform: "translateZ(40px)" }}>
                <div className="w-12 h-12 rounded-full border border-[#c5a880]/30 flex items-center justify-center bg-black/80 text-white font-mono text-xs">
                  ₹240
                </div>
              </div>
            </div>

            {/* Inner shadows depth glow */}
            <div className="absolute inset-0 bg-[#c5a880]/2 opacity-0 hover:opacity-100 duration-500 transition-opacity pointer-events-none" />
          </motion.div>



        </div>

      </div>

      {/* Bounce scroll down button */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity" onClick={onVisitCafe}>
        <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-white/50 mb-2">Scroll To Discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-[#c5a880]" />
        </motion.div>
      </div>

    </section>
  );
}
