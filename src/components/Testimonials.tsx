import { Star, Quote } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const testimonials = [
  {
    name: 'Priya Sankar',
    location: 'Madurai',
    rating: 5,
    text: 'New Tailoring made my wedding blouse and it fit like a dream. The stitching was so neat and the finishing was premium. Highly recommended!',
  },
  {
    name: 'Lakshmi Narayanan',
    location: 'Chennai',
    rating: 5,
    text: 'I have been stitching my chudidars here for over two years. Every single time the fit is perfect and the delivery is always on time. Trustworthy work.',
  },
  {
    name: 'Karthik Raman',
    location: 'Coimbatore',
    rating: 5,
    text: 'Got my formal shirts tailored here and the result was excellent. Crisp collars, perfect sleeves, and great fabric suggestions. Worth every rupee.',
  },
];

export default function Testimonials() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative bg-brown-900 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            Testimonials
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-cream-50 sm:text-5xl">
            What Our <span className="text-gold-400">Customers Say</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-cream-100/70">
            Real stories from happy customers who trust us with their tailoring
            needs. (Sample reviews shown for demonstration.)
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="reveal relative rounded-2xl border border-gold-500/15 bg-brown-800/60 p-7 transition-all duration-300 hover:border-gold-500/40 hover:shadow-xl"
            >
              <Quote className="absolute right-5 top-5 text-gold-500/20" size={40} />
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold-400 text-gold-400" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-cream-100/80">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500/20 font-serif text-lg font-bold text-gold-400">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-cream-50">{t.name}</p>
                  <p className="text-xs text-cream-100/60">{t.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
