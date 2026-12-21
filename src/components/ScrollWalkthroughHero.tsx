import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_FRAMES = 305;

interface Chapter {
  number: string;
  label: string;
  title: string;
  subtitle: string;
}

const CHAPTERS: Chapter[] = [
  {
    number: '01',
    label: 'CHAPTER 01 — THE ENTRANCE',
    title: 'Step Inside Quiet Luxury',
    subtitle: 'A sculpted walnut threshold opens into Kakaku Boutique.',
  },
  {
    number: '02',
    label: 'CHAPTER 02 — THE RECEPTION',
    title: 'Warm Travertine & Welcome',
    subtitle: 'Bespoke hospitality crafted around calm, unhurried arrival.',
  },
  {
    number: '03',
    label: 'CHAPTER 03 — THE ARTISAN KITCHEN',
    title: 'Gourmet Kitchen & Espresso Bar',
    subtitle: 'Hand-crafted marble island, warm pendant glow, and curated flavors.',
  },
  {
    number: '04',
    label: 'CHAPTER 04 — THE SUITE',
    title: 'Rest in Pure Serenity',
    subtitle: 'Hand-woven linens, warm brass accents, and tailored comfort.',
  },
  {
    number: '05',
    label: 'CHAPTER 05 — THE BALCONY',
    title: 'Open Horizons at Golden Hour',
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

  const chapter = CHAPTERS[activeChapter];
  const isReady = loadedCount > 10;

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[5200px] w-full bg-[#141210]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Scrubbed WebP Frame Canvas */}
        <canvas
          ref={canvasRef}
          className="h-full w-full block"
          aria-label="Kakaku Boutique Hotel architectural walkthrough"
        />

        {/* Editorial Gradient Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/60" />

        {/* Subtle Loading Pill */}
        {!isReady && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#141210]/80 backdrop-blur-sm transition-opacity">
            <div className="text-xs uppercase tracking-[0.3em] text-[#FAF7F2]/80">
              Preparing Walkthrough…
            </div>
          </div>
        )}

        {/* Top Corner Metadata */}
        <div className="pointer-events-none absolute inset-x-0 top-20 z-10 flex items-center justify-between px-6 md:px-12 text-[11px] uppercase tracking-[0.26em] text-[#FAF7F2]/75">
          <span>KAKAKU BOUTIQUE — ADILABAD</span>
          <span className="hidden sm:inline">CURATED ARCHITECTURAL STAY</span>
        </div>

        {/* Centered Chapter Typography */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <p className="mb-4 text-[11px] uppercase tracking-[0.32em] text-[#E5C9A8] transition-all duration-500">
            {chapter.label}
          </p>
          <h1
            key={chapter.number}
            className="max-w-3xl font-['Cormorant_Garamond',serif] text-4xl font-normal tracking-tight text-[#FAF7F2] sm:text-6xl md:text-7xl leading-[1.05] drop-shadow-sm"
          >
            {chapter.title}
          </h1>
          <p className="mt-4 max-w-xl text-sm font-light text-[#FAF7F2]/85 sm:text-base">
            {chapter.subtitle}
          </p>
        </div>

        {/* Bottom HUD: Chapter Progress + Scroll Cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 flex items-end justify-between px-6 md:px-12">
          {/* 01 / 05 + 5-segment progress bar */}
          <div className="flex flex-col gap-2.5">
            <div className="font-['Cormorant_Garamond',serif] text-lg tracking-widest text-[#FAF7F2]">
              {chapter.number}{' '}
              <span className="text-[#FAF7F2]/45">/ 05</span>
            </div>
            <div className="flex items-center gap-1.5">
              {CHAPTERS.map((c, idx) => (
                <span
                  key={c.number}
                  className={`h-[2px] transition-all duration-300 ${
                    idx <= activeChapter
                      ? 'w-7 bg-[#E5C9A8]'
                      : 'w-4 bg-[#FAF7F2]/25'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Scroll Prompt */}
          <div className="flex items-center gap-3 pr-36 sm:pr-44 text-[11px] uppercase tracking-[0.28em] text-[#FAF7F2]/75">
            <span>Scroll to Enter</span>
            <span className="inline-block h-6 w-[1px] bg-[#FAF7F2]/45 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
