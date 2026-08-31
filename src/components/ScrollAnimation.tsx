/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Coffee, Sparkles, ChefHat, History, Heart } from "lucide-react";

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 120;

export default function ScrollAnimation() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const text1Ref = useRef<HTMLDivElement | null>(null);
  const text2Ref = useRef<HTMLDivElement | null>(null);
  const text3Ref = useRef<HTMLDivElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameIndexRef = useRef<number>(0);

  // States for preloader and indicators
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loaderStatus, setLoaderStatus] = useState("Calibrating hearth stone temperatures...");

  // Numerical range of cinematic images
  const frameUrls = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
    const frameNum = String(i + 1).padStart(3, "0");
    return `/frames/ezgif-frame-${frameNum}.jpg`;
  });

  // Keep user engaged during images sifting
  useEffect(() => {
    if (isPreloaded) return;
    const interval = setInterval(() => {
      const messages = [
        "Sifting biological heritage grains...",
        "Measuring hydration ratio thresholds...",
        "Incubating Nagpur sourdough culture...",
        "Laminating rich European butter folds...",
        "Brewing specialty espresso pour-overs...",
        "Synchronizing golden commercial frames..."
      ];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setLoaderStatus(randomMsg);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPreloaded]);

  // Preload all 120 images on mount
  useEffect(() => {
    let active = true;
    let loadedCount = 0;

    const handleImageLoad = () => {
      if (!active) return;
      loadedCount++;
      const pct = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
      setLoadingProgress(pct);

      if (loadedCount === TOTAL_FRAMES) {
        setIsPreloaded(true);
        // Paint frame 0 immediately upon preloading
        requestAnimationFrame(() => {
          renderFrame(0);
        });
      }
    };

    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = frameUrls[i];
      img.onload = handleImageLoad;
      img.onerror = () => {
        // Resilience to continue loading if a frame glitches
        handleImageLoad();
      };
      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;

    return () => {
      active = false;
    };
  }, []);

  // Frame painting engine styled with aspect-ratio cover scaling
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imagesRef.current[index - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[index + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth || img.width || 1280;
    const imgHeight = img.naturalHeight || img.height || 720;

    // High fidelity "object-fit: cover" calculation for responsive viewport scale
    const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
    const drawWidth = imgWidth * scale;
    const drawHeight = imgHeight * scale;
    const drawX = (canvasWidth - drawWidth) / 2;
    const drawY = (canvasHeight - drawHeight) / 2;

    // Fast clear and high quality smoothing
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  // Sync canvas size dynamically supporting high-definition screen ratios
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const displayWidth = parent.clientWidth;
      const displayHeight = parent.clientHeight;
      const dpr = window.devicePixelRatio || 1;

      // sharp retina pixels
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
      }

      // repaint frames instantly on resize
      renderFrame(currentFrameIndexRef.current);
    };

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasSize();
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    syncCanvasSize();

    return () => {
      resizeObserver.disconnect();
    };
  }, [isPreloaded]);

  // Handle GSAP ScrollTrigger Sequence
  useEffect(() => {
    if (!isPreloaded) return;

    const ctx = gsap.context(() => {
      const frameObj = { val: 0 };

      // Pin the section and scrub frames
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=260%", // perfect scrolling distance for comfortable pace
          scrub: 1.2, // buttery-smooth scroll inertia
          pin: true,
          pinSpacing: true,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
          }
        }
      });

      // Frame Index tween
      tl.to(frameObj, {
        val: TOTAL_FRAMES - 1,
        ease: "none",
        duration: 10,
        onUpdate: () => {
          const idx = Math.floor(frameObj.val);
          currentFrameIndexRef.current = idx;
          setCurrentFrameIndex(idx);
          renderFrame(idx);
        }
      }, 0);

      // --- TEXT OVERLAYS SYNCHRONIZATION ---

      // Sequence 1: Crafted With Patience
      tl.fromTo(text1Ref.current,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: "power2.out" },
        0.5
      );
      tl.to(text1Ref.current,
        { opacity: 0, y: -35, scale: 0.96, duration: 1.3, ease: "power2.in" },
        2.5
      );

      // Sequence 2: Slow Fermentation. Extraordinary Flavor.
      tl.fromTo(text2Ref.current,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: "power2.out" },
        3.8
      );
      tl.to(text2Ref.current,
        { opacity: 0, y: -35, scale: 0.96, duration: 1.3, ease: "power2.in" },
        5.8
      );

      // Sequence 3: Welcome to Essence Bakery & Cafe
      tl.fromTo(text3Ref.current,
        { opacity: 0, y: 35, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: "power2.out" },
        7.2
      );
      tl.to(text3Ref.current,
        { opacity: 0, scale: 1.02, duration: 1.0, ease: "power2.inOut" },
        9.2
      );

    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, [isPreloaded]);

  return (
    <section
      ref={containerRef}
      id="cinematic-animation"
      className="relative w-full h-screen bg-[#070605] overflow-hidden"
    >
      {/* Dynamic atmospheric layer shadows */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0c0a] via-transparent to-[#161513] z-20 pointer-events-none" />
      <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />

      {/* Embedded High Performance Canvas */}
      <div className="absolute inset-0 w-full h-full z-0">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block object-cover"
          id="scroll-animation-canvas"
        />
      </div>

      {/* --- PRELOADER HUD (ELEGANT INTEGRATED BLIND) --- */}
      {!isPreloaded && (
        <div className="absolute inset-0 bg-[#0d0c0a] flex flex-col items-center justify-center z-50 px-6 select-none">
          <div className="relative w-72 max-w-sm flex flex-col items-center">
            {/* Soft ambient spinner */}
            <div className="relative w-20 h-20 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#c5a880]/15" />
              <div 
                className="absolute inset-0 rounded-full border-t-2 border-[#c5a880] animate-spin" 
                style={{ animationDuration: "1s" }}
              />
              <Coffee className="w-7 h-7 text-[#c5a880] animate-pulse" />
            </div>

            {/* Micro details counter */}
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-[#c5a880]/60 mb-2">
              Bake Cinema Preloading
            </span>
            <div className="font-display text-4xl font-light text-[#c5a880] tracking-wider mb-4">
              {String(loadingProgress).padStart(3, "0")}%
            </div>

            {/* Custom line status */}
            <p className="font-sans text-xs text-white/50 tracking-widest text-center min-h-[1.5rem]">
              {loaderStatus}
            </p>
          </div>
        </div>
      )}

      {/* --- TEXT CONTENT OVERLAYS --- */}
      {isPreloaded && (
        <div className="absolute inset-0 z-30 container max-w-6xl mx-auto px-6 md:px-12 flex flex-col items-center justify-center select-none pointer-events-none text-center">
          
          {/* Overlay 1: Crafted With Patience */}
          <div
            ref={text1Ref}
            className="absolute flex flex-col items-center opacity-0 transform translate-y-8"
          >
            <div className="flex items-center space-x-2 text-[#c5a880] font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              <Sparkles className="w-4 h-4 text-[#c5a880] animate-pulse" />
              <span>artisan dedication</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-tight font-light max-w-4xl">
              Crafted with <span className="italic block font-normal text-[#c5a880]">Patience</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-white/60 tracking-wider max-w-md font-light">
              Witness the absolute integration of Nagpur's finest sourdough micro-cultures emerging from patience.
            </p>
          </div>

          {/* Overlay 2: Slow Fermentation. Extraordinary Flavor. */}
          <div
            ref={text2Ref}
            className="absolute flex flex-col items-center opacity-0 transform translate-y-8"
          >
            <div className="flex items-center space-x-2 text-[#c5a880] font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              <ChefHat className="w-4 h-4 text-[#c5a880]" />
              <span>hearth tradition</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight font-light max-w-4xl">
              Slow Fermentation.<br />
              <span className="italic font-normal text-[#c5a880]">Extraordinary Flavor.</span>
            </h2>
            <p className="mt-4 font-sans text-xs sm:text-sm text-white/60 tracking-wider max-w-md font-light">
              We slow-mature each artisan batch for 36 hours to naturally extract deeper notes, texture and shattering crusts.
            </p>
          </div>

          {/* Overlay 3: Welcome to Essence Bakery & Cafe */}
          <div
            ref={text3Ref}
            className="absolute flex flex-col items-center opacity-0 transform translate-y-8"
          >
            <div className="flex items-center space-x-2 text-[#c5a880] font-mono text-[10px] md:text-xs tracking-[0.3em] uppercase font-semibold mb-4">
              <History className="w-4 h-4 text-[#c5a880]" />
              <span>heritage sanctuary</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none font-light max-w-4xl">
              Welcome to<br />
              <span className="italic font-normal text-[#c5a880] mt-2 block">Essence Bakery & Cafe</span>
            </h2>
            <p className="mt-6 font-sans text-xs sm:text-sm text-white/70 tracking-widest max-w-lg font-light">
              Enter Nagpur's destination devouring authentic Viennoiserie, gourmet stone-oven loaves, and specialty roasts.
            </p>
          </div>

        </div>
      )}

      {/* --- SIDEBAR DOT PROGRESS HIGHLIGHTER --- */}
      {isPreloaded && (
        <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center space-y-4">
          <div className="w-[1px] h-12 bg-white/10" />
          {[
            { frame: 10, label: "Patience" },
            { frame: 60, label: "Fermentation" },
            { frame: 110, label: "Essence Sanctuary" }
          ].map((item, idx) => {
            const activeIdx = scrollProgress < 0.35 ? 0 : scrollProgress < 0.7 ? 1 : 2;
            const isActive = idx === activeIdx;
            return (
              <div
                key={idx}
                className="group relative flex items-center justify-end cursor-pointer pointer-events-auto"
                onClick={() => {
                  if (!containerRef.current) return;
                  const scrollTriggerInstance = ScrollTrigger.getById("cinematic-scroll");
                  const startY = containerRef.current.offsetTop;
                  const totalScrollDist = window.innerHeight * 2.6; // Scroll duration
                  const targetScroll = startY + (idx * 0.45 + 0.1) * totalScrollDist;
                  window.scrollTo({
                    top: targetScroll,
                    behavior: "smooth"
                  });
                }}
              >
                <span className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-mono text-[9px] text-[#c5a880] tracking-widest uppercase whitespace-nowrap bg-black/90 px-2 py-1 rounded border border-white/5 pointer-events-none">
                  {item.label}
                </span>
                <div 
                  className={`w-2 h-2 rounded-full border transition-all duration-300 ${
                    isActive 
                      ? "bg-[#c5a880] border-[#c5a880] scale-125 shadow-[0_0_8px_#c5a880]" 
                      : "bg-transparent border-white/25 hover:border-white/55"
                  }`}
                />
              </div>
            );
          })}
          <div className="w-[1px] h-12 bg-white/10" />
        </div>
      )}

      {/* --- BOTTOM FLOATING HUD DETAILS --- */}
      {isPreloaded && (
        <div className="absolute bottom-6 left-6 md:left-10 z-40 flex items-center space-x-3 text-white/30 font-mono text-[9px] tracking-widest uppercase pointer-events-none">
          <div className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-ping" />
          <span className="text-[#c5a880]/70 font-semibold">SCROLL TRACK INTERPLAY</span>
          <span>•</span>
          <span>FRAME {String(currentFrameIndex + 1).padStart(3, "0")} / {TOTAL_FRAMES}</span>
        </div>
      )}
    </section>
  );
}
