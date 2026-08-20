import { Scissors, ArrowRight } from 'lucide-react';
import { SHOP } from '@/config';

const heroImg =
  'https://images.pexels.com/photos/38246571/pexels-photo-38246571.jpeg?auto=compress&cs=tinysrgb&w=1800';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Tailor crafting a bespoke garment"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#241008]/[.96] via-[#5b1c2b]/80 to-[#c78421]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241008]/75 via-transparent to-[#6d2535]/20" />
      </div>

      {/* Subtle brand watermark */}
      <div className="pointer-events-none absolute right-[-7rem] top-1/2 hidden -translate-y-1/2 opacity-[0.18] lg:block">
        <img
          src="/new-tailoring-logo.png"
          alt=""
          className="h-[34rem] w-[34rem] rounded-full object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-16 lg:px-8">
        <div className="max-w-2xl rounded-3xl border border-cream-100/10 bg-brown-900/20 p-6 shadow-2xl backdrop-blur-[2px] sm:p-9">
          <span className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-gold-500/40 bg-brown-900/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-gold-400 backdrop-blur-sm">
            <Scissors size={14} /> Premium Tailoring
          </span>

          <h1
            className="mt-6 animate-fade-up font-serif text-5xl font-bold leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            {SHOP.name}
          </h1>

          <p
            className="mt-4 animate-fade-up font-serif text-2xl text-gold-400 sm:text-3xl"
            style={{ animationDelay: '0.25s', opacity: 0 }}
          >
            {SHOP.tagline}
          </p>

          <p
            className="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-cream-100/85 sm:text-lg"
            style={{ animationDelay: '0.4s', opacity: 0 }}
          >
            Where every stitch tells a story of precision and care. From custom
            blouses to bridal couture, we craft garments that fit you perfectly —
            because you deserve nothing less than excellence.
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '0.55s', opacity: 0 }}
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-brown-900 transition-all hover:bg-gold-400 hover:shadow-xl"
            >
              Explore Services
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream-100/40 px-7 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm transition-all hover:border-gold-400 hover:bg-brown-800/40 hover:text-gold-400"
            >
              Book Your Stitching
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream-100/60">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-cream-100/40 p-1.5">
          <span className="h-2 w-1 animate-float rounded-full bg-gold-400" />
        </div>
      </div>
    </section>
  );
}
