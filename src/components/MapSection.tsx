import { MapPin } from 'lucide-react';
import { SHOP } from '@/config';
import { useReveal } from '@/hooks/useReveal';

export default function MapSection() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-cream-100 pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            Visit Us
          </p>
          <h2 className="mt-3 flex items-center justify-center gap-2 font-serif text-4xl font-bold text-brown-900 sm:text-5xl">
            <MapPin className="text-gold-600" size={32} />
            Find Us <span className="text-gold-600">Here</span>
          </h2>
        </div>

        <div className="reveal mt-10 overflow-hidden rounded-3xl border border-beige-400/40 shadow-lg">
          <iframe
            title="New Tailoring location"
            src={SHOP.mapEmbedUrl}
            width="100%"
            height="420"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-4 text-center text-sm text-brown-500">
          {SHOP.address}
        </p>
      </div>
    </section>
  );
}
