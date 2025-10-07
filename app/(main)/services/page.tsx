import ServiceCard from '@/components/ui/service-card';
import { ShieldCheck, Building, Users, Video } from 'lucide-react';

const services = [
  {
    title: 'Static Guarding',
    description: 'Dedicated on-site security personnel to protect your premises around the clock. Ideal for corporate offices, factories, and residential buildings.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: 'Mobile Patrols',
    description: 'Regular and random patrols to ensure the security of a wider area or multiple locations. A visible deterrent to potential intruders.',
    icon: <Building className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: 'Event Security',
    description: 'Professional security teams to manage crowds, control access, and ensure safety at public and private events of all sizes.',
    icon: <Users className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: 'CCTV Monitoring',
    description: '24/7 surveillance of your property from our state-of-the-art control room, with rapid response protocols.',
    icon: <Video className="w-12 h-12 text-gold-dark" />,
  },
    {
    title: 'Access Control Systems',
    description: 'Installation and management of modern access control systems, including keycards, biometrics, and visitor management.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
  {
    title: '24/7 Emergency Response',
    description: 'Our dedicated teams are on standby to respond to any security incidents or emergencies, ensuring minimal disruption and maximum safety.',
    icon: <ShieldCheck className="w-12 h-12 text-gold-dark" />,
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Our Services</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Comprehensive security solutions for every need.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
}