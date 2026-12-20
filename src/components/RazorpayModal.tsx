import { useState, useEffect } from 'react';
import { X, ShieldCheck, Calendar, Users, CreditCard } from 'lucide-react';
import { HOTEL_INFO, Room, ROOMS } from '../data/hotelData';
import { hotelStore } from '../data/hotelStore';

interface RazorpayModalProps {
  isOpen: boolean;
  initialRoom?: Room | null;
  onClose: () => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function RazorpayModal({ isOpen, initialRoom, onClose }: RazorpayModalProps) {
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoom?.id || ROOMS[0].id);

  useEffect(() => {
    if (initialRoom?.id) {
      setSelectedRoomId(initialRoom.id);
    }
  }, [initialRoom]);
  const [nights, setNights] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const room = ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0];
  const totalAmount = room.pricePerNight * nights;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    const isPlaceholderKey = HOTEL_INFO.razorpayKey.includes('placeholder');

    if (typeof window.Razorpay === 'function' && !isPlaceholderKey) {
      const options = {
        key: HOTEL_INFO.razorpayKey,
        amount: totalAmount * 100,
        currency: 'INR',
        name: HOTEL_INFO.name,
        description: `${room.name} (${nights} Night${nights > 1 ? 's' : ''})`,
        prefill: {
          name: guestName,
          email: guestEmail,
          contact: guestPhone,
        },
        theme: { color: '#C69C6D' },
        handler: (response: { razorpay_payment_id: string }) => {
          hotelStore.addBooking({
            guestName,
            guestPhone,
            guestEmail,
            roomId: room.id,
            roomName: room.name,
            checkIn,
            nights,
            amount: totalAmount,
            paymentId: response.razorpay_payment_id,
            status: 'Confirmed',
          });
          setStatusMsg(`Booking confirmed! Payment ID: ${response.razorpay_payment_id}`);
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } else {
      // Demo / Test mode fallback when placeholder key is active
      hotelStore.addBooking({
        guestName: guestName || 'Guest',
        guestPhone: guestPhone || '+91 00000 00000',
        guestEmail: guestEmail || 'guest@example.com',
        roomId: room.id,
        roomName: room.name,
        checkIn: checkIn || new Date().toISOString().slice(0, 10),
        nights,
        amount: totalAmount,
        paymentId: `demo_${Date.now().toString().slice(-6)}`,
        status: 'Pending',
      });
      setStatusMsg(
        `Demo Mode: ₹${totalAmount.toLocaleString('en-IN')} booking recorded in Admin Panel for ${room.name}. Add your live VITE_RAZORPAY_KEY_ID in .env to accept live payments.`
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/60 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#FAF7F2] border border-[#C69C6D]/30 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#1C1917]/5 text-[#1C1917]"
        >
          <X size={20} />
        </button>

        <span className="text-xs uppercase tracking-[0.2em] text-[#9E7647] font-semibold">
          Instant Reservation
        </span>
        <h3 className="font-serif text-3xl font-semibold text-[#1C1917] mt-1">
          Book Your Stay
        </h3>

        <form onSubmit={handlePayment} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-[#6B6560] mb-1.5">
              Select Room
            </label>
            <select
              value={selectedRoomId}
              onChange={(e) => setSelectedRoomId(e.target.value)}
              className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#C69C6D]"
            >
              {ROOMS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} — ₹{r.pricePerNight.toLocaleString('en-IN')}/night
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#6B6560] mb-1.5">
                <Calendar size={12} className="inline mr-1" /> Check-in
              </label>
              <input
                type="date"
                required
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C69C6D]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[#6B6560] mb-1.5">
                <Users size={12} className="inline mr-1" /> Nights
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={nights}
                onChange={(e) => setNights(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#C69C6D]"
              />
            </div>
          </div>

          <input
            type="text"
            required
            placeholder="Full Name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#C69C6D]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="tel"
              required
              placeholder="Phone / WhatsApp"
              value={guestPhone}
              onChange={(e) => setGuestPhone(e.target.value)}
              className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#C69C6D]"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#C69C6D]"
            />
          </div>

          <div className="rounded-xl bg-[#F0EAE1] p-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6B6560]">Total Payable ({nights} night{nights > 1 ? 's' : ''})</p>
              <p className="font-serif text-2xl font-semibold text-[#1C1917]">
                ₹{totalAmount.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#9E7647] font-medium">
              <ShieldCheck size={16} />
              <span>Razorpay Secured</span>
            </div>
          </div>

          {statusMsg && (
            <div className="rounded-xl bg-[#1C1917] text-[#FAF7F2] p-3.5 text-xs leading-relaxed">
              {statusMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] font-medium text-sm hover:bg-[#9E7647] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <CreditCard size={16} />
            <span>Pay ₹{totalAmount.toLocaleString('en-IN')} with Razorpay</span>
          </button>
        </form>
      </div>
    </div>
  );
}
