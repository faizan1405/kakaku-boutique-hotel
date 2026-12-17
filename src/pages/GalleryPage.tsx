import { useState } from 'react';
import { X, Film, Image as ImageIcon } from 'lucide-react';
import { ALL_GALLERY_MEDIA } from '../data/galleryMedia';

const FILTERS = ['All', 'Photos', 'Videos'] as const;

export function GalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items = ALL_GALLERY_MEDIA.filter((item) => {
    if (filter === 'Photos') return item.type === 'image';
    if (filter === 'Videos') return item.type === 'video';
    return true;
  });

  const photoCount = ALL_GALLERY_MEDIA.filter((i) => i.type === 'image').length;
  const videoCount = ALL_GALLERY_MEDIA.filter((i) => i.type === 'video').length;

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-8 sm:p-14 border border-[#1C1917]/10">
        <span className="text-xs uppercase tracking-[0.28em] text-[#9E7647] font-semibold">
          Complete Visual Tour
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#1C1917] mt-2">
          Inside Kakaku ({ALL_GALLERY_MEDIA.length} Moments)
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6B6560]">
          Explore all {photoCount} photographs and {videoCount} video walkthroughs from Kakaku
          Boutique Hotel.
        </p>

        <div className="flex flex-wrap gap-2.5 mt-7">
          {FILTERS.map((f) => {
            const count =
              f === 'All'
                ? ALL_GALLERY_MEDIA.length
                : f === 'Photos'
                  ? photoCount
                  : videoCount;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  filter === f
                    ? 'bg-[#1C1917] text-[#FAF7F2]'
                    : 'bg-[#F0EAE1] text-[#1C1917] hover:bg-[#C69C6D]/30'
                }`}
              >
                {f === 'Photos' && <ImageIcon size={13} />}
                {f === 'Videos' && <Film size={13} />}
                <span>
                  {f} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
          {items.map((item) =>
            item.type === 'video' ? (
              <div
                key={item.src}
                className="relative h-72 rounded-2xl overflow-hidden bg-[#1C1917] border border-[#C69C6D]/30 flex flex-col"
              >
                <video
                  src={item.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <button
                key={item.src}
                onClick={() => setLightbox(item.src)}
                className="group relative h-72 rounded-2xl overflow-hidden text-left cursor-pointer bg-[#F0EAE1]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </button>
            )
          )}
        </div>
      </div>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#1C1917]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close image preview"
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X size={22} />
          </button>
          <img
            src={lightbox}
            alt="Gallery preview"
            className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
