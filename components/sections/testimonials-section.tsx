import TestimonialCard from '@/components/ui/testimonial-card';

const testimonials = [
  {
    quote: "Poomrapee Security has provided us with exceptional service. Their guards are professional, punctual, and highly trained. We've seen a significant improvement in our site's security since partnering with them.",
    author: 'Somchai L.',
    role: 'Facility Manager',
    company: 'CPN Group',
  },
  {
    quote: "The team at Poomrapee is responsive and easy to work with. They tailored a security plan that perfectly fit our needs and budget. Highly recommended for any business looking for reliable security.",
    author: 'Jane S.',
    role: 'Operations Director',
    company: 'Central Retail',
  },
  {
    quote: "We hired Poomrapee for a large corporate event, and they were fantastic. Their team managed access control and crowd flow seamlessly, ensuring a safe and successful event for everyone.",
    author: 'Chris W.',
    role: 'Event Coordinator',
    company: 'MICE Agency',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-2">What Our Clients Say</h2>
        <p className="text-muted-foreground mb-12">
          Real stories from satisfied partners.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;