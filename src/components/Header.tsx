import { useEffect, useState } from 'react';

interface HeaderProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { label: 'Daylight', href: '#daylight' },
  { label: 'Layers', href: '#layers' },
  { label: 'Configure', href: '#configure' },
  { label: 'Studio', href: '#studio' },
];

export default function Header({ onOpenReservation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#06080B]/82 backdrop-blur-2xl border-b border-white/10'
          : 'bg-gradient-to-b from-[#06080B]/70 to-transparent'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="#daylight"
          className="font-display text-lg md:text-[19px] font-semibold tracking-[0.14em] text-[#F4F6F9] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm"
        >
          SOLARIS-ARCH
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] text-[#CBD5E1]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-white hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <button
          type="button"
          onClick={onOpenReservation}
          className="px-5 py-2.5 text-[13px] font-medium text-[#06080B] bg-[#F4F6F9] hover:bg-white rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06080B] focus-visible:ring-white"
        >
          Reserve Viewing
        </button>
      </div>
    </header>
  );
}
