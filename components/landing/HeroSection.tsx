"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight, Compass, ChevronDown } from "lucide-react";

/**
 * Scroll-driven cinematic opening.
 *
 * The 50 frames in /public/frames are drawn onto a sticky <canvas> while the
 * user scrolls through a tall section. Smoothness comes from three things:
 *  1. every frame is preloaded and decoded up front (no flashes of empty canvas),
 *  2. the rendered position eases toward the scroll position each animation frame,
 *  3. the two frames either side of that position are cross-faded, so 50 frames
 *     read as continuous motion instead of stepping.
 */

const FRAME_COUNT = 50;
const framePath = (i: number) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, "0")}.jpg`;

// How quickly the drawn frame catches up with the scroll position (0–1 per 60fps tick).
const EASE = 0.12;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetRef = useRef(0); // frame index the scroll position asks for (fractional)
  const currentRef = useRef(0); // frame index currently drawn (fractional, eased)
  const dirtyRef = useRef(true); // set when a redraw is needed regardless of movement
  const [loaded, setLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    targetRef.current = Math.min(Math.max(p, 0), 1) * (FRAME_COUNT - 1);
  });

  // Preload and decode every frame.
  useEffect(() => {
    let cancelled = false;
    const images: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    imagesRef.current = images;

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.onload = () => {
          // decode() moves JPEG decoding off the scroll path; ignore if unsupported.
          const decoded = img.decode ? img.decode().catch(() => undefined) : Promise.resolve();
          decoded.then(() => {
            if (!cancelled) {
              images[i] = img;
              dirtyRef.current = true;
              setLoaded((n) => n + 1);
            }
            resolve();
          });
        };
        img.onerror = () => resolve();
        img.src = framePath(i);
      });

    // First frame first so something is on screen immediately, then the rest.
    load(0).then(() => {
      for (let i = 1; i < FRAME_COUNT; i++) load(i);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Render loop.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastDrawn = -1;
    let lastTime = performance.now();
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(rect.width * dpr);
      height = Math.round(rect.height * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        ctx.imageSmoothingQuality = "high";
        dirtyRef.current = true;
      }
    };

    // Nearest frame that has finished loading (search outward from i).
    const nearestLoaded = (i: number) => {
      const imgs = imagesRef.current;
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (imgs[i - d]) return imgs[i - d];
        if (imgs[i + d]) return imgs[i + d];
      }
      return null;
    };

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    };

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / (1000 / 60), 4);
      lastTime = now;

      const target = targetRef.current;
      let current = currentRef.current;
      if (reduceMotion) {
        current = target;
      } else {
        // Frame-rate independent easing toward the scroll position.
        current += (target - current) * (1 - Math.pow(1 - EASE, dt));
        if (Math.abs(target - current) < 0.001) current = target;
      }
      currentRef.current = current;

      if (width && height && (dirtyRef.current || Math.abs(current - lastDrawn) > 0.0005)) {
        const base = Math.floor(current);
        const frac = current - base;
        const a = nearestLoaded(base);
        const b = frac > 0.001 ? imagesRef.current[base + 1] : null;
        if (a) {
          drawCover(a, 1);
          if (b) drawCover(b, frac);
          ctx.globalAlpha = 1;
          lastDrawn = current;
          dirtyRef.current = false;
        }
      }

      raf = requestAnimationFrame(render);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // Overlay choreography, all keyed off scroll progress through the section.
  const introOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.16], [0, -60]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const outroOpacity = useTransform(scrollYProgress, [0.84, 0.96], [0, 1]);
  const outroY = useTransform(scrollYProgress, [0.84, 0.96], [40, 0]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const ready = loaded > 0;

  const scrollToStory = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Travel Compass opening sequence"
      className="relative h-[320vh] md:h-[400vh] bg-[#a9b4b6]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-gradient-to-b from-[#8fa0ab] via-[#bcbfb6] to-[#c8b59c]">
        {/* Frame canvas: full-bleed on landscape; on portrait screens it is widened
            and edge-faded so the cloud logo in the final frames stays on screen. */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          } portrait:inset-auto portrait:left-1/2 portrait:top-1/2 portrait:h-auto portrait:w-[150vw] portrait:aspect-video portrait:-translate-x-1/2 portrait:-translate-y-1/2 portrait:[mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]`}
        />

        {/* Soft scrim so overlay text stays legible over bright sky. */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.28),transparent_65%)]" />

        {/* Intro copy over the empty sky of the first frames */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/15 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-300" />
            <span>Travel Compass</span>
            <span className="text-white/50">•</span>
            <span>₹ INR Precision</span>
          </div>
          <h1 className="max-w-5xl text-4xl font-extrabold uppercase leading-[0.95] tracking-tightest text-white drop-shadow-[0_4px_24px_rgba(15,23,42,0.45)] sm:text-6xl md:text-7xl lg:text-8xl">
            Journeys Crafted In The Clouds.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 drop-shadow-[0_2px_12px_rgba(15,23,42,0.5)] sm:text-xl">
            An autonomous travel intelligence that turns spontaneous wanderlust into verified,
            spatially orchestrated itineraries, priced precisely in Indian Rupees (₹).
          </p>
        </motion.div>

        {/* Outro: calls to action once the cloud logo has formed */}
        <motion.div
          style={{ opacity: outroOpacity, y: outroY }}
          className="absolute inset-x-0 bottom-[9%] flex flex-col items-center gap-4 px-6 sm:flex-row sm:justify-center"
        >
          <Link
            href="/trips/new"
            className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-sky-500 via-pink-500 to-emerald-500 px-8 py-4 text-sm font-bold tracking-wide text-white shadow-pastel-glow transition-all hover:scale-[1.02] hover:opacity-95 active:scale-[0.98] sm:w-auto"
          >
            <Compass className="h-4 w-4 transition-transform group-hover:rotate-45" />
            <span>CRAFT YOUR EXPEDITION (₹ INR)</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#story"
            onClick={scrollToStory}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/60 bg-white/85 px-7 py-4 text-sm font-semibold tracking-wide text-slate-800 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:shadow-md sm:w-auto"
          >
            <span>DISCOVER THE STORY</span>
            <ChevronDown className="h-4 w-4 text-slate-500" />
          </a>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-white/85"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll to take flight</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </motion.div>

        {/* Thin progress line */}
        <motion.div
          style={{ scaleX: progressScale }}
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-sky-400 via-pink-400 to-emerald-400"
        />

        {/* Loading state for the very first paint */}
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          </div>
        )}
      </div>
    </section>
  );
}
