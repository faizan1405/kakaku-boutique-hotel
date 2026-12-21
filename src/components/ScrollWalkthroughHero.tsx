import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_FRAMES = 305;

interface Chapter {
  number: string;
  shortName: string;
  label: string;
  title: string;
  accent: string;
  subtitle: string;
}

const CHAPTERS: Chapter[] = [
  {
    number: '01',
    shortName: 'Entrance',
    label: 'CHAPTER 01 — THE ENTRANCE',
    title: 'Step Inside',
    accent: 'Quiet Luxury',
    subtitle: 'A sculpted walnut & brass threshold opens into Kakaku Boutique.',
  },
  {
    number: '02',
    shortName: 'Reception',
    label: 'CHAPTER 02 — THE RECEPTION',
    title: 'Warm Travertine',
    accent: '& Welcome',
    subtitle: 'Bespoke hospitality crafted around calm, unhurried arrival.',
  },
  {
    number: '03',
    shortName: 'Kitchen',
    label: 'CHAPTER 03 — THE ARTISAN KITCHEN',
    title: 'Gourmet Kitchen',
    accent: '& Espresso Bar',
    subtitle: 'Hand-crafted marble island, warm pendant glow, and curated flavors.',
  },
  {
    number: '04',
    shortName: 'Suite',
    label: 'CHAPTER 04 — THE SUITE',
    title: 'Rest in Pure',
    accent: 'Serenity',
    subtitle: 'Hand-woven linens, warm brass accents, and tailored comfort.',
  },
  {
    number: '05',
    shortName: 'Balcony',
    label: 'CHAPTER 05 — THE BALCONY',
    title: 'Open Horizons',
    accent: 'at Golden Hour',
    subtitle: 'Floor-to-ceiling glass framing lush views and tranquil waters.',
  },
];

function getFramePath(index: number): string {
  const padded = String(index + 1).padStart(4, '0');
  return `/frames/frame_${padded}.webp`;
}

export function ScrollWalkthroughHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chapterTextRef = useRef<HTMLDivElement>(null);
  const topProgressRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);

  // Preload WebP frame sequence
  useEffect(() => {
    let isMounted = true;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        if (!isMounted) return;
        setLoadedCount((prev) => prev + 1);
        if (i === 0) {
          drawFrame(0);
        }
      };
      imgs[i] = img;
    }
    imagesRef.current = imgs;

    return () => {
      isMounted = false;
    };
  }, []);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth * dpr;
    const height = canvas.clientHeight * dpr;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    // Object-fit: cover math
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    } else {
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Redraw on resize
  useEffect(() => {
    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // GSAP ScrollTrigger scrubbing
  useGSAP(
    () => {
      const state = { frame: 0 };

      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.85,
          onUpdate: (self) => {
            const p = self.progress;
            if (topProgressRef.current) {
              topProgressRef.current.style.transform = `scaleX(${p})`;
            }
            if (canvasRef.current) {
              canvasRef.current.style.transform = `scale(${1.01 + p * 0.05})`;
            }
            const chapterIdx = Math.min(
              CHAPTERS.length - 1,
              Math.floor(p * CHAPTERS.length)
            );
            setActiveChapter(chapterIdx);
          },
        },
        onUpdate: () => {
          const idx = Math.round(state.frame);
          if (idx !== currentFrameRef.current) {
            currentFrameRef.current = idx;
            drawFrame(idx);
          }
        },
      });
    },
    { scope: containerRef }
  );

  // Staggered GSAP reveal animation on every chapter change
  useEffect(() => {
    if (!chapterTextRef.current) return;
    const ctx = gsap.context(() => {
      const items = chapterTextRef.current?.querySelectorAll('.chapter-reveal-item');
      if (!items || items.length === 0) return;
      gsap.fromTo(
        items,
        { y: 38, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    }, chapterTextRef);
    return () => ctx.revert();
  }, [activeChapter]);

  const chapter = CHAPTERS[activeChapter];
  const loadPct = Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100));
  const isReady = loadedCount > 12;

  const scrollToChapter = (idx: number) => {
    if (!containerRef.current) return;
    const top = containerRef.current.offsetTop;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = top + (idx / CHAPTERS.length) * scrollable + 20;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[5200px] w-full bg-[#12100E]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Top-Edge Walkthrough Progress Hairline */}
        <div
          ref={topProgressRef}
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[2px] origin-left bg-gradient-to-r from-[#C69C6D] via-[#E5C9A8] to-[#FAF7F2]"
          style={{ transform: 'scaleX(0)' }}
        />

        {/* Scrubbed WebP Frame Canvas */}
        <canvas
          ref={canvasRef}
          className="h-full w-full block scale-[1.01]"
          aria-label="Kakaku Boutique Hotel architectural walkthrough"
        />

        {/* Multi-layered Cinematic Vignette, Warm Ambient Glow & Film Grain */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#12100E]/65 via-[#12100E]/15 to-[#12100E]/80" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(18,16,14,0.6)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,201,168,0.12)_0%,transparent_65%)]" />

        {/* Luxury Preloader */}
        {!isReady && (
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#12100E]/90 backdrop-blur-md transition-opacity duration-500">
            <span className="font-['Cormorant_Garamond',serif] text-2xl italic tracking-wide text-[#E5C9A8]">
              Kakaku Boutique
            </span>
            <div className="mt-4 h-[1px] w-44 overflow-hidden bg-[#FAF7F2]/15">
              <div
                className="h-full bg-[#E5C9A8] transition-all duration-300"
                style={{ width: `${loadPct}%` }}
              />
            </div>
            <span className="mt-2.5 text-[10px] uppercase tracking-[0.35em] text-[#FAF7F2]/60">
              Preparing Tour · {loadPct}%
            </span>
          </div>
        )}

        {/* Top Corner Architectural Metadata */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-10 flex items-center justify-between px-6 md:px-12 text-[10px] uppercase tracking-[0.3em] text-[#FAF7F2]/70">
          <span className="flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#E5C9A8]" />
            KAKAKU BOUTIQUE — ADILABAD
          </span>
          <span className="hidden sm:inline">EST. 2024 · CURATED ARCHITECTURAL STAY</span>
        </div>

        {/* Right-Side Interactive Chapter Rail (Desktop) */}
        <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-3 rounded-2xl border border-[#FAF7F2]/10 bg-[#12100E]/35 px-3.5 py-4 backdrop-blur-md md:flex">
          {CHAPTERS.map((c, idx) => {
            const active = idx === activeChapter;
            return (
              <button
                key={c.number}
                type="button"
                onClick={() => scrollToChapter(idx)}
                className="group flex items-center gap-2.5 text-right focus:outline-none"
              >
                <span
                  className={`text-[10px] uppercase tracking-[0.25em] transition-all duration-500 ${
                    active
                      ? 'text-[#E5C9A8] opacity-100'
                      : 'text-[#FAF7F2]/45 opacity-70 group-hover:text-[#FAF7F2]/85'
                  }`}
                >
                  {c.shortName}
                </span>
                <span
                  className={`h-[1px] transition-all duration-500 ${
                    active ? 'w-7 bg-[#E5C9A8]' : 'w-3 bg-[#FAF7F2]/30 group-hover:w-5'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Centered Luxury Chapter Typography */}
        <div
          ref={chapterTextRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="chapter-reveal-item mb-4 inline-flex items-center gap-3 rounded-full border border-[#E5C9A8]/30 bg-[#12100E]/40 px-4 py-1.5 backdrop-blur-md">
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#E5C9A8]">
              {chapter.label}
            </span>
          </div>

          <h1 className="chapter-reveal-item max-w-4xl font-['Cormorant_Garamond',serif] text-5xl font-normal tracking-tight text-[#FAF7F2] sm:text-6xl md:text-7xl lg:text-8xl leading-[1.02] drop-shadow-md">
            {chapter.title}{' '}
            <span className="italic font-light text-[#E5C9A8]">{chapter.accent}</span>
          </h1>

          <div className="chapter-reveal-item my-5 h-[1px] w-14 bg-[#E5C9A8]/55" />

          <p className="chapter-reveal-item max-w-lg text-sm font-light tracking-wide text-[#FAF7F2]/85 sm:text-base">
            {chapter.subtitle}
          </p>
        </div>

        {/* Bottom HUD: Chapter Progress + Scroll Cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex items-end justify-between px-6 md:px-12">
          {/* 01 / 05 + 5-segment progress bar */}
          <div className="flex flex-col gap-2.5">
            <div className="font-['Cormorant_Garamond',serif] text-xl tracking-widest text-[#FAF7F2]">
              {chapter.number}{' '}
              <span className="text-sm text-[#FAF7F2]/45">/ 05</span>
            </div>
            <div className="flex items-center gap-1.5">
              {CHAPTERS.map((c, idx) => (
                <span
                  key={c.number}
                  className={`h-[2px] rounded-full transition-all duration-500 ${
                    idx <= activeChapter
                      ? 'w-8 bg-[#E5C9A8]'
                      : 'w-4 bg-[#FAF7F2]/25'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Scroll Prompt */}
          <div className="flex items-center gap-3 pr-36 sm:pr-44 text-[10px] uppercase tracking-[0.32em] text-[#FAF7F2]/75">
            <span>Scroll to Enter</span>
            <span className="inline-block h-7 w-[1px] bg-gradient-to-b from-[#E5C9A8] to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
