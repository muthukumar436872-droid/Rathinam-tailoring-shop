import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { SHOP, waLink } from '@/config';
import { useReveal } from '@/hooks/useReveal';

const serviceOptions = [
  'Blouse Stitching',
  'Chudidar / Salwar Stitching',
  'Shirt Stitching',
  'Pant Stitching',
  'Saree Blouse',
  'Kids Wear',
  'Bridal / Wedding Wear',
  'Alteration & Repair',
];

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hello New Tailoring! I'd like to book a service.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/${SHOP.whatsappNumber}?text=${msg}`, '_blank');
  };

  const contactItems = [
    { icon: Phone, label: 'Phone', value: SHOP.phoneDisplay, href: `tel:${SHOP.whatsappNumber}` },
    { icon: MessageCircle, label: 'WhatsApp', value: SHOP.phoneDisplay, href: waLink("Hello New Tailoring!") },
    { icon: Mail, label: 'Email', value: SHOP.email, href: `mailto:${SHOP.email}` },
    { icon: MapPin, label: 'Address', value: SHOP.address },
    { icon: Clock, label: 'Working Hours', value: SHOP.hours },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-cream-50 py-20 lg:py-28"
    >
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6461076/pexels-photo-6461076.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt=""
          className="h-full w-full object-cover opacity-[0.09]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-cream-50/90" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <p className="reveal text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
            Contact
          </p>
          <h2 className="reveal mt-3 font-serif text-4xl font-bold text-brown-900 sm:text-5xl">
            Get In <span className="text-gold-600">Touch</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-brown-600">
            Ready to get started? Send us an enquiry and we'll get back to you on
            WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Contact info */}
          <div className="reveal space-y-4">
            {contactItems.map((c) => {
              const inner = (
                <div className="flex items-start gap-4 rounded-2xl border border-beige-400/40 bg-white/70 p-5 transition-all hover:border-gold-500/50 hover:shadow-md">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-600">
                    <c.icon size={22} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brown-500">
                      {c.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-brown-800">
                      {c.value}
                    </p>
                  </div>
                </div>
              );
              return c.href ? (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="block">
                  {inner}
                </a>
              ) : (
                <div key={c.label}>{inner}</div>
              );
            })}
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="reveal rounded-2xl border border-beige-400/40 bg-white/80 p-6 shadow-sm sm:p-8"
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-brown-800">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-beige-400/60 bg-cream-50 px-4 py-2.5 text-sm text-brown-900 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-brown-800">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-beige-400/60 bg-cream-50 px-4 py-2.5 text-sm text-brown-900 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-brown-800">
                  Select Service
                </label>
                <select
                  id="service"
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-xl border border-beige-400/60 bg-cream-50 px-4 py-2.5 text-sm text-brown-900 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                >
                  <option value="">Choose a service…</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-brown-800">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-beige-400/60 bg-cream-50 px-4 py-2.5 text-sm text-brown-900 outline-none transition-colors focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
                  placeholder="Tell us about your requirements…"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-brown-900 transition-all hover:bg-gold-400 hover:shadow-lg"
              >
                <Send size={17} />
                Send via WhatsApp
              </button>
              <p className="text-center text-xs text-brown-500">
                Submitting opens WhatsApp with your details pre-filled.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
