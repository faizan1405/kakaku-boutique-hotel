import { HOTEL_INFO, ROOMS, Room } from './hotelData';
import { ALL_GALLERY_MEDIA, GalleryMediaItem } from './galleryMedia';

export interface BookingRecord {
  id: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  nights: number;
  amount: number;
  paymentId: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  createdAt: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  checkIn: string;
  guests: string;
  notes: string;
  status: 'New' | 'Contacted' | 'Converted';
  createdAt: string;
}

export interface HotelSettings {
  name: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  razorpayKey: string;
}

const KEYS = {
  rooms: 'kakaku_rooms_v1',
  bookings: 'kakaku_bookings_v1',
  enquiries: 'kakaku_enquiries_v1',
  settings: 'kakaku_settings_v1',
  gallery: 'kakaku_gallery_v1',
};

const DEFAULT_BOOKINGS: BookingRecord[] = [
  {
    id: 'BK-1041',
    guestName: 'Aarav Sharma',
    guestPhone: '+91 98490 11223',
    guestEmail: 'aarav.sharma@example.com',
    roomId: 'executive-double',
    roomName: 'Executive Double Room',
    checkIn: '2026-12-24',
    nights: 2,
    amount: 4598,
    paymentId: 'pay_RzpDemo98412',
    status: 'Confirmed',
    createdAt: '2026-12-19',
  },
  {
    id: 'BK-1042',
    guestName: 'Priya Deshmukh',
    guestPhone: '+91 97012 44556',
    guestEmail: 'priya.d@example.com',
    roomId: 'deluxe-double',
    roomName: 'Deluxe Double Room',
    checkIn: '2026-12-26',
    nights: 1,
    amount: 1899,
    paymentId: 'pay_RzpDemo98499',
    status: 'Pending',
    createdAt: '2026-12-20',
  },
];

const DEFAULT_ENQUIRIES: EnquiryRecord[] = [
  {
    id: 'ENQ-201',
    name: 'Rahul Verma',
    phone: '+91 99887 66554',
    checkIn: '2026-12-28',
    guests: '3 Guests',
    notes: 'Looking for early check-in around 9 AM.',
    status: 'New',
    createdAt: '2026-12-20',
  },
];

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event('kakaku-store-update'));
  } catch {
    // ignore storage quota errors
  }
}

export const hotelStore = {
  getRooms: (): Room[] => load(KEYS.rooms, ROOMS),
  saveRooms: (rooms: Room[]) => save(KEYS.rooms, rooms),

  getBookings: (): BookingRecord[] => load(KEYS.bookings, DEFAULT_BOOKINGS),
  addBooking: (b: Omit<BookingRecord, 'id' | 'createdAt'>) => {
    const list = hotelStore.getBookings();
    const record: BookingRecord = {
      ...b,
      id: `BK-${1040 + list.length + 1}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    save(KEYS.bookings, [record, ...list]);
    return record;
  },
  updateBookingStatus: (id: string, status: BookingRecord['status']) => {
    const list = hotelStore.getBookings().map((b) => (b.id === id ? { ...b, status } : b));
    save(KEYS.bookings, list);
  },

  getEnquiries: (): EnquiryRecord[] => load(KEYS.enquiries, DEFAULT_ENQUIRIES),
  addEnquiry: (e: Omit<EnquiryRecord, 'id' | 'status' | 'createdAt'>) => {
    const list = hotelStore.getEnquiries();
    const record: EnquiryRecord = {
      ...e,
      id: `ENQ-${200 + list.length + 1}`,
      status: 'New',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    save(KEYS.enquiries, [record, ...list]);
    return record;
  },
  updateEnquiryStatus: (id: string, status: EnquiryRecord['status']) => {
    const list = hotelStore.getEnquiries().map((e) => (e.id === id ? { ...e, status } : e));
    save(KEYS.enquiries, list);
  },

  getGallery: (): GalleryMediaItem[] => load(KEYS.gallery, ALL_GALLERY_MEDIA),
  saveGallery: (items: GalleryMediaItem[]) => save(KEYS.gallery, items),

  getSettings: (): HotelSettings =>
    load(KEYS.settings, {
      name: HOTEL_INFO.name,
      address: HOTEL_INFO.address,
      phone: HOTEL_INFO.phone,
      whatsappNumber: HOTEL_INFO.whatsappNumber,
      email: HOTEL_INFO.email,
      razorpayKey: HOTEL_INFO.razorpayKey,
    }),
  saveSettings: (s: HotelSettings) => save(KEYS.settings, s),
};
