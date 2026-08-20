import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Pricing from '@/components/Pricing';
import Gallery from '@/components/Gallery';
import WhyHow from '@/components/WhyHow';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import MapSection from '@/components/MapSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50 font-sans text-brown-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Gallery />
        <WhyHow />
        <Testimonials />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
