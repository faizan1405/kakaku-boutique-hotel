import { Wifi, Wind, Utensils, Sparkles, MapPin, ShieldCheck } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export function AboutPage({ onBookClick }: { onBookClick: () => void }) {
  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto space-y-12">
      <div className="bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-8 sm:p-14 border border-[#1C1917]/10">
        <span className="text-xs uppercase tracking-[0.28em] text-[#9E7647] font-semibold">
          Our Story & Heritage
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#1C1917] mt-2 leading-tight">
          A Quiet Sanctuary in Adilabad
        </h1>
        <p className="mt-5 text-base sm:text-lg text-[#6B6560] max-w-3xl leading-relaxed">
          {HOTEL_INFO.name} (also known as <em>{HOTEL_INFO.alternateName}</em>) was created for
          guests who want warmth, privacy, and character. Located at NTR Square in Dwaraka Nagar,
          we blend handcrafted interiors—floral canopies, cane dividers, and cobalt & emerald room
          palettes—with modern reliability.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <img
            src="/media/lounge/floral-lounge.jpg"
            alt="Floral Lounge at Kakaku Boutique Hotel"
            className="rounded-2xl h-80 w-full object-cover shadow-md"
          />
          <img
            src="/media/lounge/reading-nook.jpg"
            alt="Reading Nook at Kakaku Boutique Hotel"
            className="rounded-2xl h-80 w-full object-cover shadow-md"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {[
            { icon: Wifi, title: 'High-Speed Wi-Fi', desc: 'Seamless connectivity for remote work and streaming.' },
            { icon: Wind, title: 'Climate-Controlled Rooms', desc: 'Quiet split AC units in every room.' },
            { icon: Utensils, title: 'Shared Kitchen & Café', desc: 'In-house dining plus shared cooking facilities.' },
            { icon: Sparkles, title: 'Daily Housekeeping', desc: 'Fresh linens, sanitized baths, and 24/7 hot water.' },
            { icon: MapPin, title: 'Central NTR Square', desc: 'Minutes from Adilabad transit, dining, and markets.' },
            { icon: ShieldCheck, title: 'Safe & Private', desc: 'In-room digital safes and attentive front-desk care.' },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl bg-white border border-[#1C1917]/10">
              <item.icon size={22} className="text-[#9E7647]" />
              <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-3">{item.title}</h3>
              <p className="text-sm text-[#6B6560] mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <button
            onClick={onBookClick}
            className="px-7 py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer"
          >
            Book Your Stay
          </button>
        </div>
      </div>
    </div>
  );
}
