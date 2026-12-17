import { MessageCircle } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export function WhatsAppButton() {
  const message = encodeURIComponent(
    'Hello Kakaku Boutique Hotel! I would like to enquire about room availability and rates.'
  );
  const href = `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1C1917] text-[#FAF7F2] shadow-xl border border-[#C69C6D]/40 hover:bg-[#25D366] hover:text-white hover:border-transparent transition-all duration-300 group"
    >
      <MessageCircle size={20} className="text-[#25D366] group-hover:text-white transition-colors" />
      <span className="text-sm font-medium hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
