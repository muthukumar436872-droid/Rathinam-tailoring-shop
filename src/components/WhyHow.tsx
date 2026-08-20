import { Ruler, Gem, Clock, Tag } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const features = [
  { icon: Ruler, title: 'Perfect Fitting', desc: 'Every garment is measured to your exact body for a flawless fit.' },
  { icon: Gem, title: 'Premium Quality', desc: 'We use fine techniques and durable stitching that lasts.' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'Your time matters. We deliver when we promise, every time.' },
  { icon: Tag, title: 'Affordable Pricing', desc: 'Honest, transparent rates with no hidden charges.' },
];

const steps = [
  { num: '01', title: 'Choose Your Design', desc: 'Bring your idea or pick from our collection of patterns.' },
  { num: '02', title: 'Take Measurements', desc: 'Our master tailors take precise body measurements.' },
  { num: '03', title: 'Expert Stitching', desc: 'We craft your garment with care and attention to detail.' },
  { num: '04', title: 'Get Your Perfect Fit', desc: 'Try it on, enjoy the fit, and walk away delighted.' },
];

export default function WhyHow() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative overflow-hidden bg-cream-100 py-20 lg:py-28">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6765650/pexels-photo-6765650.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="h-full w-full object-cover opacity-[0.11]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cream-100/85" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        {/* Why Choose Us */}
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            Why Choose Us
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-brown-900 sm:text-5xl">
            The New Tailoring <span className="text-gold-600">Difference</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="reveal group rounded-2xl border border-beige-400/40 bg-white/70 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/50 hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-600 transition-colors group-hover:bg-gold-500 group-hover:text-white">
                <f.icon size={26} />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-brown-900">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brown-600">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="mt-20 text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            How It Works
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-brown-900 sm:text-5xl">
            Your Journey to a <span className="text-gold-600">Perfect Fit</span>
          </h2>
        </div>

        <div className="relative mt-14">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.num} className="reveal relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500 bg-cream-100 font-serif text-xl font-bold text-gold-600 shadow-sm">
                  {s.num}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-brown-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brown-600">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
