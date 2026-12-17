import { useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/hotelData';

const CATEGORIES = ['All', 'Rooms', 'Lounge', 'Reception', 'Dining', 'Details'];

export function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-8 sm:p-14 border border-[#1C1917]/10">
        <span className="text-xs uppercase tracking-[0.28em] text-[#9E7647] font-semibold">
          Visual Tour
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#1C1917] mt-2">
          Inside Kakaku
        </h1>

        <div className="flex flex-wrap gap-2 mt-7">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#1C1917] text-[#FAF7F2]'
                  : 'bg-[#F0EAE1] text-[#1C1917] hover:bg-[#C69C6D]/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {items.map((item) => (
            <button
              key={item.title}
              onClick={() => setLightbox(item.src)}
              className="group relative h-72 rounded-2xl overflow-hidden text-left cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#FAF7F2]">
                <span className="text-[10px] uppercase tracking-widest text-[#C69C6D]">
                  {item.category}
                </span>
                <p className="font-serif text-xl font-medium">{item.title}</p>
              </div>
            </button>
          ))}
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
