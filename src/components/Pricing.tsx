import { Check, ArrowRight } from 'lucide-react';
import { waLink } from '@/config';
import { useReveal } from '@/hooks/useReveal';

const plans = [
  { name: 'Blouse Stitching', price: '499', features: ['Custom measurements', 'Premium finishing', '2 fittings included'] },
  { name: 'Chudidar Stitching', price: '699', features: ['Custom measurements', 'Designer patterns', '2 fittings included'] },
  { name: 'Shirt Stitching', price: '599', features: ['Perfect fit guarantee', 'Collar & cuff options', '1 fitting included'] },
  { name: 'Pant Stitching', price: '499', features: ['Precise length & waist', 'Multiple styles', '1 fitting included'] },
  { name: 'Alteration', price: '199', features: ['Quick turnaround', 'Any garment type', 'Quality assured'] },
];

export default function Pricing() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="pricing"
      ref={ref}
      className="relative overflow-hidden bg-cream-100 py-20 lg:py-28"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6765654/pexels-photo-6765654.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="h-full w-full object-cover opacity-[0.10]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cream-100/85" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            Pricing
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-brown-900 sm:text-5xl">
            Transparent <span className="text-gold-600">Rates</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-brown-600">
            Quality tailoring at honest prices. Prices may vary depending on
            design and material.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {plans.map((p, i) => (
            <article
              key={p.name}
              className={`reveal group flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                i === 1
                  ? 'border-gold-500 bg-white shadow-lg'
                  : 'border-beige-400/50 bg-white/70 hover:border-gold-500/50'
              }`}
            >
              {i === 1 && (
                <span className="absolute -mt-9 self-center rounded-full bg-gold-500 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brown-900">
                  Popular
                </span>
              )}
              <h3 className="font-serif text-lg font-semibold text-brown-900">
                {p.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-2xl font-bold text-brown-600">₹</span>
                <span className="font-serif text-4xl font-bold text-brown-900">
                  {p.price}
                </span>
                <span className="text-sm text-brown-500">+</span>
              </div>
              <ul className="mt-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-brown-600">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(
                  `Hello New Tailoring! I'd like to book ${p.name} (starting at ₹${p.price}+).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  i === 1
                    ? 'bg-gold-500 text-brown-900 hover:bg-gold-400'
                    : 'border border-brown-600 text-brown-700 hover:border-gold-500 hover:bg-gold-500 hover:text-brown-900'
                }`}
              >
                Book Now
                <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>

        <p className="reveal mt-10 text-center text-sm italic text-brown-500">
          Prices may vary depending on design and material.
        </p>
      </div>
    </section>
  );
}
