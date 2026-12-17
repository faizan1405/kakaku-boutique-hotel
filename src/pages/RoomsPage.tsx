import { useState } from 'react';
import { Check, Users, Maximize2 } from 'lucide-react';
import { ROOMS, Room } from '../data/hotelData';

export function RoomsPage({ onBookRoom }: { onBookRoom: (room: Room) => void }) {
  const [activeImage, setActiveImage] = useState<Record<string, boolean>>({});

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto space-y-10">
      <div className="bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-8 sm:p-14 border border-[#1C1917]/10">
        <span className="text-xs uppercase tracking-[0.28em] text-[#9E7647] font-semibold">
          Accommodations
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#1C1917] mt-2">
          Rooms & Suites
        </h1>
        <p className="mt-4 text-base text-[#6B6560] max-w-2xl">
          Every room at Kakaku Boutique Hotel is individually styled. Toggle room views below and
          reserve instantly with Razorpay.
        </p>

        <div className="mt-12 space-y-10">
          {ROOMS.map((room) => {
            const showSecondary = !!activeImage[room.id];
            return (
              <div
                key={room.id}
                className="grid lg:grid-cols-12 gap-8 rounded-3xl bg-white border border-[#1C1917]/10 overflow-hidden shadow-sm p-5 sm:p-7 items-center"
              >
                <div className="lg:col-span-6 space-y-3">
                  <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden">
                    <img
                      src={showSecondary ? room.secondaryImage : room.image}
                      alt={room.name}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveImage({ ...activeImage, [room.id]: false })}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                        !showSecondary
                          ? 'bg-[#1C1917] text-[#FAF7F2]'
                          : 'bg-[#F0EAE1] text-[#1C1917]'
                      }`}
                    >
                      Primary View
                    </button>
                    <button
                      onClick={() => setActiveImage({ ...activeImage, [room.id]: true })}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                        showSecondary
                          ? 'bg-[#1C1917] text-[#FAF7F2]'
                          : 'bg-[#F0EAE1] text-[#1C1917]'
                      }`}
                    >
                      Alternate Angle
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-4 text-xs text-[#9E7647] font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Users size={14} /> {room.capacity}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 size={14} /> {room.size}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                    {room.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#6B6560] leading-relaxed">
                    {room.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {room.amenities.map((a) => (
                      <div key={a} className="flex items-center gap-2 text-sm text-[#1C1917]">
                        <Check size={15} className="text-[#9E7647] shrink-0" />
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-[#1C1917]/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-[#6B6560]">Tariff</span>
                      <p className="font-serif text-3xl font-semibold text-[#1C1917]">
                        ₹{room.pricePerNight.toLocaleString('en-IN')}
                        <span className="text-sm font-sans font-normal text-[#6B6560]"> / night</span>
                      </p>
                    </div>
                    <button
                      onClick={() => onBookRoom(room)}
                      className="px-7 py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer"
                    >
                      Book & Pay Online
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
