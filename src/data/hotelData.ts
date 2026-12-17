export interface Room {
  id: string;
  name: string;
  tagline: string;
  pricePerNight: number;
  capacity: string;
  size: string;
  image: string;
  secondaryImage: string;
  amenities: string[];
  description: string;
}

export const HOTEL_INFO = {
  name: 'Kakaku Boutique Hotel',
  alternateName: 'Kakaku The Guest House',
  tagline: 'A quiet, handcrafted sanctuary in the heart of Adilabad.',
  address: '7-1-33/5, 1st Floor, NTR Square, Dwaraka Nagar, Adilabad, Telangana 504001',
  phone: '+91 81794 75753',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '918179475753',
  email: import.meta.env.VITE_HOTEL_EMAIL || 'kakakutheguesthouse@gmail.com',
  razorpayKey: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_kakaku_placeholder',
};

export const ROOMS: Room[] = [
  {
    id: 'deluxe-double',
    name: 'Deluxe Double Room',
    tagline: 'Cobalt canopy accents & serene comfort',
    pricePerNight: 1899,
    capacity: '2 Guests',
    size: '240 sq. ft.',
    image: '/media/rooms/deluxe-blue.jpg',
    secondaryImage: '/media/rooms/deluxe-blue-2.jpg',
    amenities: ['King Bed', 'Air Conditioning', 'Mini Fridge & Safe', 'High-Speed Wi-Fi', '24/7 Hot Water'],
    description:
      'Designed for couples and solo travelers seeking calm. Features signature cobalt-blue ceiling medallions, sheer canopy drapes, plush bedding, and a private work-and-tea nook.',
  },
  {
    id: 'executive-double',
    name: 'Executive Double Room',
    tagline: 'Emerald heritage & illuminated vanity',
    pricePerNight: 2299,
    capacity: '2 Guests',
    size: '280 sq. ft.',
    image: '/media/rooms/executive-emerald.jpg',
    secondaryImage: '/media/rooms/executive-emerald-2.jpg',
    amenities: ['Queen Canopy Bed', 'LED Vanity Mirror', 'Smart TV', 'Cane Lounge Chair', 'In-Room Dining'],
    description:
      'Rich emerald accents meet woven cane craftsmanship and warm Persian-style runners. Ideal for extended stays with a dedicated dressing mirror and quiet street views.',
  },
  {
    id: 'executive-triple',
    name: 'Executive Triple Suite',
    tagline: 'Spacious family & group retreat',
    pricePerNight: 2899,
    capacity: '3 Guests',
    size: '340 sq. ft.',
    image: '/media/rooms/executive-triple.jpg',
    secondaryImage: '/media/rooms/suite-corner.jpg',
    amenities: ['3 Guest Capacity', 'Split AC', 'Shared Kitchen Access', 'Daily Housekeeping', 'Complimentary Tea'],
    description:
      'Tailored for small families and business colleagues. Generous floor space, curated lighting, and seamless access to our floral lounge and shared kitchen.',
  },
];

export const GALLERY_ITEMS = [
  { src: '/media/lounge/floral-lounge.jpg', title: 'The Floral Lounge & Library', category: 'Lounge' },
  { src: '/media/lounge/reception-wall.jpg', title: 'Kakaku Heritage Wall', category: 'Reception' },
  { src: '/media/rooms/deluxe-blue.jpg', title: 'Deluxe Cobalt Sanctuary', category: 'Rooms' },
  { src: '/media/rooms/executive-emerald.jpg', title: 'Executive Emerald Suite', category: 'Rooms' },
  { src: '/media/dining/artisan-pizza.jpg', title: 'In-House Kitchen & Café', category: 'Dining' },
  { src: '/media/lounge/reading-nook.jpg', title: 'Quiet Reading Corner', category: 'Lounge' },
  { src: '/media/gallery/gallery-1.jpg', title: 'Handcrafted Interiors', category: 'Details' },
  { src: '/media/gallery/gallery-2.jpg', title: 'Evening Ambience', category: 'Details' },
];
