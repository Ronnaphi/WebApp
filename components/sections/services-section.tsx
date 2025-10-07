import { ShieldCheck } from 'lucide-react';
import ServiceCard from '@/components/ui/service-card';

const services = [
  {
    title: 'Static Guarding',
    description: 'Dedicated on-site security personnel to protect your premises around the clock.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: 'Mobile Patrols',
    description: 'Regular and random patrols to ensure the security of a wider area or multiple locations.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: 'Event Security',
    description: 'Professional security teams to manage crowds and ensure safety at your events.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: 'CCTV Monitoring',
    description: '24/7 surveillance of your property from our state-of-the-art control room.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2">Our Security Services</h2>
        <p className="text-muted-foreground mb-12">
          Comprehensive solutions tailored to your security needs.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;