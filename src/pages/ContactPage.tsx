import { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, Send } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    checkIn: '',
    guests: '2 Guests',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const text = encodeURIComponent(
      `New Enquiry from Website:\nName: ${form.name}\nPhone: ${form.phone}\nCheck-in: ${form.checkIn}\nGuests: ${form.guests}\nNotes: ${form.notes}`
    );
    window.open(`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-5 sm:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-8 bg-[#1C1917] text-[#FAF7F2] rounded-3xl p-8 sm:p-14 shadow-xl">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs uppercase tracking-[0.28em] text-[#C69C6D] font-semibold">
            Contact & Enquiry
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
            We’re Here to Welcome You
          </h1>
          <p className="text-[#FAF7F2]/75 text-sm leading-relaxed">
            Reach out for room availability, corporate stays, or family bookings in Adilabad.
          </p>

          <div className="space-y-4 pt-2 text-sm">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[#C69C6D] shrink-0 mt-0.5" />
              <span className="text-[#FAF7F2]/85">{HOTEL_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-[#C69C6D] shrink-0" />
              <a href={`tel:${HOTEL_INFO.phone}`} className="hover:text-[#C69C6D]">
                {HOTEL_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-[#C69C6D] shrink-0" />
              <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-[#C69C6D]">
                {HOTEL_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FAF7F2] text-[#1C1917] rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
              <CheckCircle2 size={44} className="text-[#9E7647]" />
              <h2 className="font-serif text-2xl font-semibold">Enquiry Received</h2>
              <p className="text-sm text-[#6B6560] max-w-sm">
                Your enquiry has been forwarded to our front desk via WhatsApp. We will call you
                back shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs underline text-[#9E7647] cursor-pointer"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="date"
                  value={form.checkIn}
                  onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                  className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                />
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests (Group)</option>
                </select>
              </div>
              <textarea
                rows={4}
                placeholder="Special requests or room preference..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send size={15} />
                <span>Send Enquiry via WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
