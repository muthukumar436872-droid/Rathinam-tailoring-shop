import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { SHOP } from '@/config';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-brown-900 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/new-tailoring-logo.png"
                alt={`${SHOP.name} logo`}
                className="h-16 w-16 rounded-full object-cover ring-1 ring-gold-500/60"
              />
              <span className="font-serif text-xl font-semibold tracking-wide text-cream-100">
                {SHOP.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs font-serif text-lg italic text-gold-400">
              {SHOP.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm text-cream-100/60">
              {SHOP.address}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream-50">
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-cream-100/70 transition-colors hover:text-gold-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-cream-50">
              Follow Us
            </h4>
            <div className="mt-4 flex gap-3">
              <a
                href={SHOP.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 text-gold-400 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-brown-900"
              >
                <Instagram size={20} />
              </a>
              <a
                href={SHOP.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 text-gold-400 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-brown-900"
              >
                <Facebook size={20} />
              </a>
              <a
                href={SHOP.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/30 text-gold-400 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-brown-900"
              >
                <MessageCircle size={20} />
              </a>
            </div>
            <p className="mt-5 text-sm text-cream-100/60">
              {SHOP.hours}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-gold-500/15 pt-6 text-center">
          <p className="text-sm text-cream-100/60">
            © 2026 {SHOP.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
