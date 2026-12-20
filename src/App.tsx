import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  MapPin,
  Phone,
  Mail,
  Wifi,
  Wind,
  Utensils,
  Sparkles,
  ArrowDownRight,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { ScrollScene3D } from './components/ScrollScene3D';
import { Navbar, PageId } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import { RazorpayModal } from './components/RazorpayModal';
import { AboutPage } from './pages/AboutPage';
import { RoomsPage } from './pages/RoomsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPanel } from './pages/AdminPanel';
import { HOTEL_INFO, ROOMS, GALLERY_ITEMS, Room } from './data/hotelData';
import { hotelStore } from './data/hotelStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useRef(0);
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === '#admin');
  const [bookingOpen, setBookingOpen] = useState(false);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryData, setEnquiryData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    guests: '2 Guests',
    notes: '',
  });

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            toggleActions: 'play none none none',
          },
        });
      });
    },
    { scope: containerRef }
  );

  const openBooking = (room?: Room) => {
    setSelectedRoom(room || null);
    setBookingOpen(true);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    hotelStore.addEnquiry(enquiryData);
    setEnquirySubmitted(true);
    const text = encodeURIComponent(
      `New Enquiry from Website:\nName: ${enquiryData.name}\nPhone: ${enquiryData.phone}\nCheck-in: ${enquiryData.checkIn}\nGuests: ${enquiryData.guests}\nNotes: ${enquiryData.notes}`
    );
    window.open(`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  if (isAdmin) {
    return (
      <AdminPanel
        onExit={() => {
          window.location.hash = '';
          setIsAdmin(false);
        }}
      />
    );
  }

  if (isAdmin) {
    return (
      <AdminPanel
        onExit={() => {
          window.location.hash = '';
          setIsAdmin(false);
        }}
      />
    );
  }

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden">
      {/* 3D Scroll-Driven Architectural Gallery */}
      <ScrollScene3D scrollProgress={scrollProgress} />

      <Navbar activePage={activePage} onNavigate={navigateTo} onBookClick={() => openBooking()} />
      <WhatsAppButton />

      <main className="relative z-10">
        {activePage === 'about' && <AboutPage onBookClick={() => openBooking()} />}
        {activePage === 'rooms' && <RoomsPage onBookRoom={(r) => openBooking(r)} />}
        {activePage === 'gallery' && <GalleryPage />}
        {activePage === 'contact' && <ContactPage />}

        {activePage === 'home' && (
          <>
        {/* HERO SECTION */}
        <section
          id="home"
          className="min-h-screen flex items-center pt-28 pb-20 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="max-w-2xl bg-[#FAF7F2]/80 backdrop-blur-md p-7 sm:p-11 rounded-3xl border border-[#C69C6D]/25 shadow-sm">
            <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#9E7647] font-semibold mb-4">
              Adilabad · Telangana
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] text-[#1C1917]">
              Where Warmth Meets{' '}
              <span className="italic font-normal text-[#9E7647]">Quiet Craft.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#6B6560] leading-relaxed">
              Welcome to <strong className="text-[#1C1917] font-medium">Kakaku Boutique Hotel</strong>.
              Handcrafted rooms, a floral reading lounge, and heartfelt hospitality at NTR Square—now
              reimagined as an immersive 3D scroll journey.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openBooking()}
                className="px-7 py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer"
              >
                Book Your Stay
              </button>
              <a
                href="#rooms"
                className="px-7 py-3.5 rounded-full border border-[#1C1917]/20 text-[#1C1917] text-sm font-medium hover:border-[#9E7647] hover:text-[#9E7647] transition-colors inline-flex items-center gap-1.5"
              >
                <span>Explore Rooms</span>
                <ArrowDownRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto reveal-section">
          <div className="grid lg:grid-cols-12 gap-10 items-center bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-7 sm:p-12 border border-[#1C1917]/10">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-[0.25em] text-[#9E7647] font-semibold">
                Our Story
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] leading-tight">
                A Boutique Sanctuary in the Heart of Adilabad
              </h2>
              <p className="text-[#6B6560] leading-relaxed">
                Also lovingly known as <em>Kakaku The Guest House</em>, our space was built for
                travelers who value character over cookie-cutter chains. From our floral-canopy
                reading lounge to our custom cobalt and emerald rooms, every corner invites you to
                slow down.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-3">
                {[
                  { icon: Wifi, label: 'High-Speed Wi-Fi' },
                  { icon: Wind, label: 'Split AC Rooms' },
                  { icon: Utensils, label: 'Shared Kitchen & Café' },
                  { icon: Sparkles, label: 'Daily Housekeeping' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5 text-sm text-[#1C1917]">
                    <item.icon size={17} className="text-[#9E7647] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src="/media/lounge/floral-lounge.jpg"
                alt="Kakaku Boutique Hotel Floral Lounge"
                className="rounded-2xl h-64 sm:h-80 w-full object-cover shadow-md"
                loading="lazy"
              />
              <img
                src="/media/lounge/reception-wall.jpg"
                alt="Kakaku Heritage Reception Wall"
                className="rounded-2xl h-64 sm:h-80 w-full object-cover shadow-md mt-6"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ROOMS SECTION */}
        <section id="rooms" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto reveal-section">
          <div className="bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-7 sm:p-12 border border-[#1C1917]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#9E7647] font-semibold">
                  Accommodations
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] mt-1">
                  Curated Rooms & Suites
                </h2>
              </div>
              <p className="text-sm text-[#6B6560] max-w-md">
                Each room pairs quiet comfort with bespoke local touches. Instant Razorpay booking
                available.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-7">
              {ROOMS.map((room) => (
                <article
                  key={room.id}
                  className="group rounded-2xl bg-white border border-[#1C1917]/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-[#1C1917]/85 backdrop-blur-sm text-[#FAF7F2] px-3 py-1 rounded-full text-xs font-medium">
                      ₹{room.pricePerNight.toLocaleString('en-IN')} / night
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-[#9E7647] font-medium">
                      {room.capacity} · {room.size}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                      {room.name}
                    </h3>
                    <p className="text-sm text-[#6B6560] mt-2 leading-relaxed flex-1">
                      {room.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {room.amenities.slice(0, 3).map((a) => (
                        <span
                          key={a}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-[#F0EAE1] text-[#1C1917]"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => openBooking(room)}
                      className="mt-6 w-full py-3 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer"
                    >
                      Book & Pay Online
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto reveal-section">
          <div className="bg-[#FAF7F2]/88 backdrop-blur-md rounded-3xl p-7 sm:p-12 border border-[#1C1917]/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#9E7647] font-semibold">
                  Visual Tour
                </span>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] mt-1">
                  Inside Kakaku
                </h2>
              </div>
              <button
                onClick={() => navigateTo('gallery')}
                className="px-6 py-3 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer self-start sm:self-auto"
              >
                View All 79 Photos & Videos
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`group relative overflow-hidden rounded-2xl ${
                    idx === 0 || idx === 3 ? 'md:col-span-2 h-64 sm:h-72' : 'h-64 sm:h-72'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/75 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 right-3 text-[#FAF7F2]">
                    <span className="text-[10px] uppercase tracking-widest text-[#C69C6D]">
                      {item.category}
                    </span>
                    <p className="font-serif text-lg font-medium leading-snug">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & ENQUIRY SECTION */}
        <section id="contact" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto reveal-section">
          <div className="grid lg:grid-cols-12 gap-8 bg-[#1C1917] text-[#FAF7F2] rounded-3xl p-7 sm:p-12 shadow-xl">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C69C6D] font-semibold">
                Contact & Enquiry
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
                Plan Your Stay in Adilabad
              </h2>
              <p className="text-[#FAF7F2]/75 text-sm leading-relaxed">
                Have a question about group bookings, early check-in, or long stays? Send us an
                enquiry and we’ll respond within minutes.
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
              {enquirySubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3">
                  <CheckCircle2 size={44} className="text-[#9E7647]" />
                  <h3 className="font-serif text-2xl font-semibold">Enquiry Received</h3>
                  <p className="text-sm text-[#6B6560] max-w-sm">
                    Thank you! Your enquiry has been forwarded to our front desk via WhatsApp. We
                    will call you back shortly.
                  </p>
                  <button
                    onClick={() => setEnquirySubmitted(false)}
                    className="mt-2 text-xs underline text-[#9E7647] cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={enquiryData.name}
                      onChange={(e) => setEnquiryData({ ...enquiryData, name: e.target.value })}
                      className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp Number"
                      value={enquiryData.phone}
                      onChange={(e) => setEnquiryData({ ...enquiryData, phone: e.target.value })}
                      className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="date"
                      value={enquiryData.checkIn}
                      onChange={(e) => setEnquiryData({ ...enquiryData, checkIn: e.target.value })}
                      className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                    />
                    <select
                      value={enquiryData.guests}
                      onChange={(e) => setEnquiryData({ ...enquiryData, guests: e.target.value })}
                      className="w-full rounded-xl border border-[#1C1917]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4+ Guests (Group)</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Special requests or room preference..."
                    value={enquiryData.notes}
                    onChange={(e) => setEnquiryData({ ...enquiryData, notes: e.target.value })}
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
        </section>
          </>
        )}
      </main>

      <footer className="relative z-10 border-t border-[#1C1917]/10 bg-[#FAF7F2]/90 backdrop-blur-sm py-8 px-5 sm:px-8 text-center text-xs text-[#6B6560] flex flex-col sm:flex-row items-center justify-center gap-3">
        <p>
          © {new Date().getFullYear()} {HOTEL_INFO.name} · NTR Square, Adilabad, Telangana.
        </p>
        <button
          onClick={() => {
            window.location.hash = '#admin';
            setIsAdmin(true);
          }}
          className="text-[#9E7647] hover:underline cursor-pointer"
        >
          Admin Portal
        </button>
      </footer>

      <RazorpayModal
        isOpen={bookingOpen}
        initialRoom={selectedRoom}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
