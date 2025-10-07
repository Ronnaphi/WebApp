import Link from 'next/link';
import { Button } from '@/components/ui/button';

const ContactSection = () => {
  return (
    <section className="py-20 bg-gold-dark text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Secure Your Premises?
        </h2>
        <p className="mb-8 text-lg">
          Contact us today for a free consultation and a no-obligation quote.
        </p>
        <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gold-dark">
          <Link href="/contact">Contact Us Now</Link>
        </Button>
      </div>
    </section>
  );
};

export default ContactSection;