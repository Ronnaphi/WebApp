import Link from 'next/link';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative bg-cover bg-center text-white py-32" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="container mx-auto text-center relative">
        <h1 className="text-5xl font-extrabold mb-4">
          Trusted Security for a Safer Thailand
        </h1>
        <p className="text-xl mb-8">
          Providing professional, reliable, and highly-trained security guards for your business and personal needs.
        </p>
        <div className="space-x-4">
          <Button asChild size="lg" className="bg-gold-dark hover:bg-gold-dark/90 text-black">
            <Link href="/contact">ขอใบเสนอราคา</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-gold-dark text-gold-dark hover:bg-gold-dark hover:text-black">
            <Link href="/services">Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;