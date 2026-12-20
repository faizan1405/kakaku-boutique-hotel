import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  CalendarCheck,
  MessageSquare,
  BedDouble,
  Images,
  Settings,
  LogOut,
  ArrowLeft,
  IndianRupee,
  Plus,
  Trash2,
  ExternalLink,
  Lock,
} from 'lucide-react';
import {
  hotelStore,
  BookingRecord,
  EnquiryRecord,
  HotelSettings,
} from '../data/hotelStore';
import { Room } from '../data/hotelData';
import { GalleryMediaItem } from '../data/galleryMedia';

type AdminTab = 'overview' | 'bookings' | 'enquiries' | 'rooms' | 'gallery' | 'settings';

export function AdminPanel({ onExit }: { onExit: () => void }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('kakaku_admin') === '1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [tab, setTab] = useState<AdminTab>('overview');
  const [bookings, setBookings] = useState<BookingRecord[]>(() => hotelStore.getBookings());
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() => hotelStore.getEnquiries());
  const [rooms, setRooms] = useState<Room[]>(() => hotelStore.getRooms());
  const [gallery, setGallery] = useState<GalleryMediaItem[]>(() => hotelStore.getGallery());
  const [settings, setSettings] = useState<HotelSettings>(() => hotelStore.getSettings());
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaTitle, setNewMediaTitle] = useState('');

  useEffect(() => {
    const sync = () => {
      setBookings(hotelStore.getBookings());
      setEnquiries(hotelStore.getEnquiries());
      setRooms(hotelStore.getRooms());
      setGallery(hotelStore.getGallery());
      setSettings(hotelStore.getSettings());
    };
    window.addEventListener('kakaku-store-update', sync);
    return () => window.removeEventListener('kakaku-store-update', sync);
  }, []);

  const flash = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(null), 2500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@kakakuboutiquehotel.com' && password === 'kakaku2026') {
      sessionStorage.setItem('kakaku_admin', '1');
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Use demo credentials below.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('kakaku_admin');
    setAuthed(false);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#1C1917]/10 shadow-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#9E7647] font-semibold">
                Staff Portal
              </span>
              <h1 className="font-serif text-3xl font-semibold text-[#1C1917] mt-1">
                Kakaku Admin
              </h1>
            </div>
            <div className="p-3 rounded-2xl bg-[#F0EAE1] text-[#9E7647]">
              <Lock size={22} />
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#1C1917]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#1C1917]/15 px-4 py-3 text-sm focus:outline-none focus:border-[#C69C6D]"
            />
            {loginError && <p className="text-xs text-red-600">{loginError}</p>}
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-5 p-3.5 rounded-xl bg-[#F0EAE1]/70 text-xs text-[#6B6560] flex items-center justify-between gap-2">
            <div>
              <p className="font-medium text-[#1C1917]">Demo Credentials:</p>
              <p>admin@kakakuboutiquehotel.com / kakaku2026</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@kakakuboutiquehotel.com');
                setPassword('kakaku2026');
              }}
              className="px-3 py-1.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-[11px] font-medium cursor-pointer shrink-0"
            >
              Auto-fill
            </button>
          </div>

          <button
            onClick={onExit}
            className="mt-6 w-full text-center text-xs text-[#6B6560] hover:text-[#1C1917] inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Public Website
          </button>
        </div>
      </div>
    );
  }

  const totalRevenue = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.amount, 0);

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: `Bookings (${bookings.length})`, icon: CalendarCheck },
    { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
    { id: 'rooms', label: `Rooms (${rooms.length})`, icon: BedDouble },
    { id: 'gallery', label: `Gallery (${gallery.length})`, icon: Images },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#1C1917] text-[#FAF7F2] p-5 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center justify-between md:block mb-6">
            <div>
              <span className="font-serif text-2xl font-semibold">Kakaku</span>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C69C6D]">Admin Panel</p>
            </div>
            <button
              onClick={onExit}
              className="md:hidden text-xs px-3 py-1.5 rounded-full bg-white/10 text-white"
            >
              View Site
            </button>
          </div>

          <nav className="flex md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#C69C6D] text-[#1C1917]'
                    : 'text-[#FAF7F2]/75 hover:bg-white/10'
                }`}
              >
                <item.icon size={16} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex flex-col gap-2 pt-6 border-t border-white/10">
          <button
            onClick={onExit}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-[#FAF7F2]/80 hover:bg-white/10 cursor-pointer"
          >
            <ArrowLeft size={14} /> View Public Website
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-red-300 hover:bg-white/10 cursor-pointer"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 overflow-y-auto">
        {savedToast && (
          <div className="fixed top-5 right-5 z-50 bg-[#1C1917] text-[#FAF7F2] px-4 py-2.5 rounded-full text-xs font-medium shadow-lg border border-[#C69C6D]/40">
            {savedToast}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold">Dashboard Overview</h1>
              <p className="text-sm text-[#6B6560] mt-1">
                Live summary of bookings, enquiries, rooms, and media.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: IndianRupee },
                { label: 'Total Bookings', value: bookings.length, icon: CalendarCheck },
                { label: 'New Enquiries', value: enquiries.filter((e) => e.status === 'New').length, icon: MessageSquare },
                { label: 'Active Rooms', value: rooms.length, icon: BedDouble },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-5 border border-[#1C1917]/10">
                  <div className="flex items-center justify-between text-[#9E7647]">
                    <span className="text-xs uppercase tracking-wider font-medium text-[#6B6560]">
                      {stat.label}
                    </span>
                    <stat.icon size={18} />
                  </div>
                  <p className="font-serif text-3xl font-semibold mt-2">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-[#1C1917]/10">
                <h2 className="font-serif text-2xl font-semibold mb-4">Recent Bookings</h2>
                <div className="space-y-3">
                  {bookings.slice(0, 4).map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] text-sm"
                    >
                      <div>
                        <p className="font-medium">{b.guestName}</p>
                        <p className="text-xs text-[#6B6560]">
                          {b.roomName} · {b.checkIn}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{b.amount.toLocaleString('en-IN')}</p>
                        <span className="text-[11px] text-[#9E7647]">{b.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#1C1917]/10">
                <h2 className="font-serif text-2xl font-semibold mb-4">Latest Enquiries</h2>
                <div className="space-y-3">
                  {enquiries.slice(0, 4).map((e) => (
                    <div
                      key={e.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] text-sm"
                    >
                      <div>
                        <p className="font-medium">{e.name}</p>
                        <p className="text-xs text-[#6B6560]">
                          {e.phone} · {e.guests}
                        </p>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#F0EAE1] text-[#9E7647] font-medium">
                        {e.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === 'bookings' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold">Bookings Management</h1>
            <div className="bg-white rounded-2xl border border-[#1C1917]/10 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F0EAE1]/60 text-xs uppercase text-[#6B6560]">
                  <tr>
                    <th className="p-4">ID</th>
                    <th className="p-4">Guest</th>
                    <th className="p-4">Room</th>
                    <th className="p-4">Check-in</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1917]/10">
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td className="p-4 font-medium">{b.id}</td>
                      <td className="p-4">
                        <p className="font-medium">{b.guestName}</p>
                        <p className="text-xs text-[#6B6560]">{b.guestPhone}</p>
                      </td>
                      <td className="p-4">
                        {b.roomName} ({b.nights}n)
                      </td>
                      <td className="p-4">{b.checkIn}</td>
                      <td className="p-4 font-semibold">₹{b.amount.toLocaleString('en-IN')}</td>
                      <td className="p-4">
                        <select
                          value={b.status}
                          onChange={(e) => {
                            hotelStore.updateBookingStatus(
                              b.id,
                              e.target.value as BookingRecord['status']
                            );
                            flash(`Booking ${b.id} updated`);
                          }}
                          className="rounded-lg border border-[#1C1917]/15 px-2.5 py-1 text-xs bg-[#FAF7F2]"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending">Pending</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold">Enquiries & Leads</h1>
            <div className="grid gap-4">
              {enquiries.map((e) => (
                <div
                  key={e.id}
                  className="bg-white rounded-2xl p-5 border border-[#1C1917]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#9E7647]">{e.id}</span>
                      <span className="text-xs text-[#6B6560]">· {e.createdAt}</span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold mt-0.5">{e.name}</h3>
                    <p className="text-xs text-[#6B6560]">
                      {e.phone} · {e.guests} · Check-in: {e.checkIn || 'Flexible'}
                    </p>
                    {e.notes && <p className="text-sm mt-2 text-[#1C1917]/80">"{e.notes}"</p>}
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={e.status}
                      onChange={(ev) => {
                        hotelStore.updateEnquiryStatus(
                          e.id,
                          ev.target.value as EnquiryRecord['status']
                        );
                        flash(`Enquiry ${e.id} updated`);
                      }}
                      className="rounded-lg border border-[#1C1917]/15 px-3 py-1.5 text-xs bg-[#FAF7F2]"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Converted">Converted</option>
                    </select>
                    <a
                      href={`https://wa.me/${e.phone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-[#25D366] text-white text-xs font-medium inline-flex items-center gap-1"
                    >
                      WhatsApp <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ROOMS */}
        {tab === 'rooms' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold">Rooms & Tariff Manager</h1>
            <div className="grid gap-5">
              {rooms.map((room, idx) => (
                <div
                  key={room.id}
                  className="bg-white rounded-2xl p-5 border border-[#1C1917]/10 grid md:grid-cols-12 gap-5 items-center"
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="md:col-span-3 h-36 w-full object-cover rounded-xl"
                  />
                  <div className="md:col-span-9 grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={room.name}
                      onChange={(e) => {
                        const next = [...rooms];
                        next[idx] = { ...room, name: e.target.value };
                        setRooms(next);
                      }}
                      className="rounded-xl border border-[#1C1917]/15 px-3 py-2 text-sm font-medium"
                    />
                    <input
                      type="number"
                      value={room.pricePerNight}
                      onChange={(e) => {
                        const next = [...rooms];
                        next[idx] = { ...room, pricePerNight: Number(e.target.value) };
                        setRooms(next);
                      }}
                      className="rounded-xl border border-[#1C1917]/15 px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={room.description}
                      onChange={(e) => {
                        const next = [...rooms];
                        next[idx] = { ...room, description: e.target.value };
                        setRooms(next);
                      }}
                      className="sm:col-span-2 rounded-xl border border-[#1C1917]/15 px-3 py-2 text-xs text-[#6B6560]"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                hotelStore.saveRooms(rooms);
                flash('Room tariffs & details saved live!');
              }}
              className="px-6 py-3 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] cursor-pointer"
            >
              Save All Room Changes
            </button>
          </div>
        )}

        {/* GALLERY */}
        {tab === 'gallery' && (
          <div className="space-y-6">
            <h1 className="font-serif text-3xl font-semibold">
              Gallery Manager ({gallery.length} items)
            </h1>
            <div className="bg-white rounded-2xl p-5 border border-[#1C1917]/10 flex flex-wrap gap-3">
              <input
                type="url"
                placeholder="Image URL (https://...)"
                value={newMediaUrl}
                onChange={(e) => setNewMediaUrl(e.target.value)}
                className="flex-1 min-w-[200px] rounded-xl border border-[#1C1917]/15 px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Title"
                value={newMediaTitle}
                onChange={(e) => setNewMediaTitle(e.target.value)}
                className="w-48 rounded-xl border border-[#1C1917]/15 px-3.5 py-2 text-sm"
              />
              <button
                onClick={() => {
                  if (!newMediaUrl) return;
                  const next: GalleryMediaItem[] = [
                    { type: 'image', src: newMediaUrl, title: newMediaTitle || 'Kakaku Photo' },
                    ...gallery,
                  ];
                  hotelStore.saveGallery(next);
                  setNewMediaUrl('');
                  setNewMediaTitle('');
                  flash('Photo added to gallery!');
                }}
                className="px-5 py-2 rounded-full bg-[#1C1917] text-[#FAF7F2] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus size={14} /> Add Photo
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {gallery.map((item, idx) => (
                <div key={item.src + idx} className="relative group rounded-xl overflow-hidden h-32 bg-[#F0EAE1]">
                  {item.type === 'video' ? (
                    <video src={item.src} className="w-full h-full object-cover" />
                  ) : (
                    <img src={item.src} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                  )}
                  <button
                    onClick={() => {
                      const next = gallery.filter((_, i) => i !== idx);
                      hotelStore.saveGallery(next);
                      flash('Media item removed');
                    }}
                    aria-label="Delete media"
                    className="absolute top-1.5 right-1.5 p-1.5 rounded-full bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <h1 className="font-serif text-3xl font-semibold">Hotel & Payment Settings</h1>
            <div className="bg-white rounded-2xl p-6 border border-[#1C1917]/10 space-y-4">
              {(
                [
                  ['name', 'Hotel Name'],
                  ['phone', 'Display Phone'],
                  ['whatsappNumber', 'WhatsApp Number (with 91)'],
                  ['email', 'Contact Email'],
                  ['address', 'Address'],
                  ['razorpayKey', 'Razorpay Key ID'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[#6B6560] mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={settings[key]}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                    className="w-full rounded-xl border border-[#1C1917]/15 px-4 py-2.5 text-sm"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  hotelStore.saveSettings(settings);
                  flash('Settings saved!');
                }}
                className="px-6 py-3 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] cursor-pointer"
              >
                Save Settings
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
