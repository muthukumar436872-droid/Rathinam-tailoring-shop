import { useReveal } from '@/hooks/useReveal';

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '1000+', label: 'Happy Customers' },
  { value: '5000+', label: 'Dresses Stitched' },
  { value: '100%', label: 'Customer Focus' },
];

const aboutImg =
  'https://images.pexels.com/photos/6461076/pexels-photo-6461076.jpeg?auto=compress&cs=tinysrgb&w=1000';
const aboutImg2 =
  'https://images.pexels.com/photos/6765650/pexels-photo-6765650.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-cream-50 py-20 lg:py-28"
    >
      {/* decorative */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/5" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-brown-900/5" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Images */}
        <div className="reveal relative">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src={aboutImg}
              alt="Tailor measuring a client"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 hidden w-44 overflow-hidden rounded-2xl border-4 border-cream-50 shadow-xl sm:block lg:-right-6 lg:w-52">
            <img
              src={aboutImg2}
              alt="Fabric and precision work"
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="absolute -left-3 -top-3 hidden rounded-2xl bg-gold-500 px-5 py-4 text-brown-900 shadow-lg sm:block">
            <p className="font-serif text-3xl font-bold leading-none">10+</p>
            <p className="text-xs font-medium uppercase tracking-wider">Years</p>
          </div>
        </div>

        {/* Text */}
        <div>
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            About Us
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold leading-tight text-brown-900 sm:text-5xl">
            Crafted With Precision,
            <br />
            <span className="text-gold-600">Designed For You</span>
          </h2>
          <p className="reveal mt-5 text-base leading-relaxed text-brown-600">
            New Tailoring provides quality tailoring, custom stitching and
            alteration services with attention to detail and perfect fitting.
            Every garment is crafted with passion, ensuring you walk away with
            something that feels truly yours.
          </p>
          <p className="reveal mt-3 text-base leading-relaxed text-brown-600">
            From everyday wear to your most special occasions, our master
            tailors bring decades of experience to every cut, seam and stitch.
          </p>

          {/* Stats */}
          <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((s) => (
              <div
                key={s.label}
                className="reveal rounded-2xl border border-beige-400/40 bg-white/60 p-5 text-center shadow-sm transition-all hover:border-gold-500/50 hover:shadow-md"
              >
                <p className="font-serif text-4xl font-bold text-brown-900">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-brown-500">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
