import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOP } from '@/config';
import { useScrolled } from '@/hooks/useReveal';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brown-900/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center">
          <img
            src="/new-tailoring-logo.png"
            alt={`${SHOP.name} logo`}
            className="h-12 w-12 rounded-full object-cover ring-1 ring-gold-500/60 sm:h-14 sm:w-14"
          />
          <span className="sr-only">{SHOP.name}</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium uppercase tracking-wider text-cream-100/90 transition-colors hover:text-gold-400"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-brown-900 transition-all hover:bg-gold-400 hover:shadow-lg lg:inline-block"
        >
          Book Now
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-1.5 text-cream-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden bg-brown-900/98 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          open ? 'max-h-[28rem] border-t border-gold-500/20' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 font-medium text-cream-100 transition-colors hover:bg-brown-800 hover:text-gold-400"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-gold-500 px-4 py-3 text-center font-semibold text-brown-900"
            >
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
