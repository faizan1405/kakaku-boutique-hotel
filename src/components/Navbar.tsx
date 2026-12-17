import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact & Enquiry', href: '#contact' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#1C1917]/10 py-3.5 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <a href="#home" className="flex flex-col">
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C1917]">
            Kakaku
          </span>
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#9E7647] -mt-1">
            Boutique Hotel · Adilabad
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1C1917]/80 hover:text-[#9E7647] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={onBookClick}
            className="px-5 py-2.5 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium hover:bg-[#9E7647] transition-colors cursor-pointer"
          >
            Book Stay
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg text-[#1C1917] hover:bg-[#1C1917]/5"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF7F2]/95 backdrop-blur-lg border-b border-[#1C1917]/10 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#1C1917] py-1"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full py-3 rounded-full bg-[#1C1917] text-[#FAF7F2] text-sm font-medium"
          >
            Book Your Stay
          </button>
        </div>
      )}
    </header>
  );
}
