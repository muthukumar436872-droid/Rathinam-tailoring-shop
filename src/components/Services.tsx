import {
  Shirt,
  Scissors,
  Sparkles,
  Baby,
  Crown,
  Wrench,
  User,
  ArrowRight,
} from 'lucide-react';
import { waLink } from '@/config';
import { useReveal } from '@/hooks/useReveal';

const services = [
  {
    icon: Shirt,
    name: 'Blouse Stitching',
    desc: 'Custom-fitted blouses crafted to flatter your silhouette with premium finishes.',
  },
  {
    icon: User,
    name: 'Chudidar / Salwar Stitching',
    desc: 'Comfortable and elegant chudidar sets tailored for everyday and festive wear.',
  },
  {
    icon: Shirt,
    name: 'Shirt Stitching',
    desc: 'Crisp, perfectly fitted shirts for formal and casual occasions.',
  },
  {
    icon: Scissors,
    name: 'Pant Stitching',
    desc: 'Tailored trousers with precise measurements for a sharp, clean drape.',
  },
  {
    icon: Sparkles,
    name: 'Saree Blouse',
    desc: 'Designer saree blouses with intricate detailing and custom neck patterns.',
  },
  {
    icon: Baby,
    name: 'Kids Wear',
    desc: 'Adorable, comfortable outfits for little ones — stitched with extra care.',
  },
  {
    icon: Crown,
    name: 'Bridal / Wedding Wear',
    desc: 'Exquisite bridal couture made to make your special day unforgettable.',
  },
  {
    icon: Wrench,
    name: 'Alteration & Repair',
    desc: 'Expert alterations and repairs to bring your favourite garments back to life.',
  },
];

export default function Services() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className="relative overflow-hidden bg-brown-900 py-20 lg:py-28"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6765056/pexels-photo-6765056.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="h-full w-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-brown-900/90" />
      </div>
      <div className="pointer-events-none absolute -right-20 top-1/2 hidden -translate-y-1/2 opacity-10 xl:block">
        <img src="/new-tailoring-logo.png" alt="" className="h-96 w-96 rounded-full object-cover" aria-hidden="true" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-400">
            What We Do
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-cream-50 sm:text-5xl">
            Our <span className="text-gold-400">Services</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-cream-100/70">
            From everyday tailoring to bridal couture, we offer a complete range
            of stitching and alteration services to suit every need.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.name}
              className="reveal group flex flex-col rounded-2xl border border-gold-500/15 bg-brown-800/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/50 hover:bg-brown-800 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-brown-900">
                <s.icon size={26} />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-cream-50">
                {s.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-100/65">
                {s.desc}
              </p>
              <a
                href={waLink(
                  `Hello New Tailoring! I'd like to enquire about ${s.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 transition-colors hover:text-gold-500"
              >
                Enquire Now
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
