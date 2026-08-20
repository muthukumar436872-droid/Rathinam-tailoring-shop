import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

type Image = { src: string; alt: string; tag: string };

const images: Image[] = [
  { src: 'https://images.pexels.com/photos/33078838/pexels-photo-33078838.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Traditional saree blouse design', tag: 'Blouse Designs' },
  { src: 'https://images.pexels.com/photos/38246571/pexels-photo-38246571.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Elegant traditional Indian saree', tag: 'Saree Blouse' },
  { src: 'https://images.pexels.com/photos/27443857/pexels-photo-27443857.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Indian bridal wear', tag: 'Bridal Wear' },
  { src: 'https://images.pexels.com/photos/12959396/pexels-photo-12959396.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Bridal lehenga with embroidery', tag: 'Bridal Wear' },
  { src: 'https://images.pexels.com/photos/46212/men-s-shirt-shirt-attire-clothing-46212.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Men shirt stitching detail', tag: 'Shirts' },
  { src: 'https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&cs=tinysrgb&w=900', alt: "Smart men's tailored formal outfit", tag: "Men's Wear" },
  { src: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=900', alt: "Elegant women's custom fashion outfit", tag: "Women's Wear" },
  { src: 'https://images.pexels.com/photos/6765654/pexels-photo-6765654.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Bespoke tailoring work', tag: 'Tailoring Work' },
  { src: 'https://images.pexels.com/photos/20158863/pexels-photo-20158863.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Traditional dress design', tag: 'Chudidar Designs' },
  { src: 'https://images.pexels.com/photos/7998343/pexels-photo-7998343.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Fashion garments on hangers', tag: 'Fashion Designs' },
  { src: 'https://images.pexels.com/photos/6765056/pexels-photo-6765056.jpeg?auto=compress&cs=tinysrgb&w=900', alt: 'Tailor working with scissors', tag: 'Tailoring Work' },
  { src: 'https://images.pexels.com/photos/8908595/pexels-photo-8908595.png?auto=compress&cs=tinysrgb&w=900', alt: 'Bridal couture detail', tag: 'Bridal Wear' },
];

export default function Gallery() {
  const ref = useReveal<HTMLElement>();
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const next = () => setActive((i) => (i === null ? i : (i + 1) % images.length));
  const prev = () =>
    setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length));

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active]);

  return (
    <section
      id="gallery"
      ref={ref}
      className="relative bg-cream-50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            Gallery
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-brown-900 sm:text-5xl">
            Our <span className="text-gold-600">Work</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-brown-600">
            A glimpse of the craftsmanship and care that goes into every piece
            we create.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className={`reveal group relative overflow-hidden rounded-2xl shadow-sm transition-all hover:shadow-xl ${
                i % 5 === 0 ? 'row-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  i % 5 === 0 ? 'h-full min-h-[16rem]' : 'aspect-square'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-900/80 via-brown-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 translate-y-3 text-xs font-semibold uppercase tracking-wider text-cream-50 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.tag}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brown-900/95 p-4 animate-fade-in"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-brown-800/80 p-2 text-cream-50 transition-colors hover:bg-gold-500 hover:text-brown-900"
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-3 rounded-full bg-brown-800/80 p-2 text-cream-50 transition-colors hover:bg-gold-500 hover:text-brown-900 sm:left-6"
            aria-label="Previous"
          >
            <ChevronLeft size={28} />
          </button>
          <figure className="max-h-[85vh] max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[active].src}
              alt={images[active].alt}
              className="max-h-[78vh] w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-cream-100/80">
              {images[active].tag} — {images[active].alt}
            </figcaption>
          </figure>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-3 rounded-full bg-brown-800/80 p-2 text-cream-50 transition-colors hover:bg-gold-500 hover:text-brown-900 sm:right-6"
            aria-label="Next"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
