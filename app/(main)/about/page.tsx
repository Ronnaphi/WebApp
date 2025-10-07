import Image from 'next/image';

const leadershipTeam = [
  {
    name: 'Mr. Poomrapee',
    role: 'Founder & CEO',
    imageUrl: '/images/leader-1.jpg',
    bio: 'With over 20 years of experience in the security industry, Mr. Poomrapee founded the company with a vision to provide unparalleled safety and peace of mind to clients across Thailand.'
  },
  {
    name: 'Ms. Siriporn',
    role: 'Chief Operating Officer',
    imageUrl: '/images/leader-2.jpg',
    bio: 'Ms. Siriporn oversees all operational aspects of the company, ensuring that our guards are highly trained, our processes are efficient, and our clients receive the best possible service.'
  }
];

export default function AboutPage() {
  return (
    <div className="container mx-auto py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">About Poomrapee Security</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Our Story, Mission, and Commitment to Your Safety.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground mb-4">
            To protect our clients' assets and ensure their peace of mind through highly professional, reliable, and technologically advanced security services. We are committed to creating a safe environment for businesses and communities to thrive.
          </p>
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-muted-foreground">
            To be the most trusted and respected security service provider in Thailand, renowned for our exceptional personnel, operational excellence, and unwavering commitment to client satisfaction.
          </p>
        </div>
        <div>
          {/* Placeholder for an image of the company's team or headquarters */}
          <Image
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
            alt="Company Team"
            width={600}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Leadership</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadershipTeam.map((leader, index) => (
            <div key={index} className="bg-card p-6 rounded-lg shadow-md flex items-center gap-6">
              <Image
                src={leader.imageUrl}
                alt={leader.name}
                width={150}
                height={150}
                className="rounded-full"
              />
              <div>
                <h3 className="text-xl font-bold">{leader.name}</h3>
                <p className="text-gold-dark font-semibold">{leader.role}</p>
                <p className="text-muted-foreground mt-2">{leader.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}