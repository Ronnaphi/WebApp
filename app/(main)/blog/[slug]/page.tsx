import Image from 'next/image';
import { notFound } from 'next/navigation';

// In a real app, this would come from a database
const posts = [
  {
    slug: 'the-importance-of-professional-security',
    title: 'The Importance of Professional Security in Today\'s World',
    excerpt: 'In an era of increasing uncertainty, professional security services are no longer a luxury but a necessity for businesses and communities...',
    coverImage: 'https://images.unsplash.com/photo-1517404215738-15263e9f9178?q=80&w=2070&auto=format&fit=crop',
    publishedAt: '2024-10-25',
    content: `
      <p>In an era of increasing uncertainty, professional security services are no longer a luxury but a necessity for businesses and communities. The presence of trained security personnel serves as a powerful deterrent to crime, preventing potential threats before they escalate. From retail stores to corporate headquarters, a visible security presence helps to create a safe and welcoming environment for both employees and customers.</p>
      <p>Beyond simple deterrence, professional guards are trained to respond to a variety of situations, including medical emergencies, fires, and security breaches. Their ability to remain calm under pressure and follow established protocols can make all the difference in a crisis. This level of preparedness is something that cannot be replicated by untrained staff or simple alarm systems.</p>
      <h2>Key Benefits of Professional Security:</h2>
      <ul>
        <li><strong>Deterrence:</strong> A visible security presence discourages criminal activity.</li>
        <li><strong>Rapid Response:</strong> Trained guards can respond swiftly and effectively to incidents.</li>
        <li><strong>Peace of Mind:</strong> Knowing your property is protected allows you to focus on your core business.</li>
        <li><strong>Customer Service:</strong> Guards often serve as the first point of contact, providing assistance and information to visitors.</li>
      </ul>
      <p>Investing in a professional security solution is an investment in the safety and continuity of your business. It sends a clear message that you prioritize the well-being of your people and the protection of your assets.</p>
    `
  },
  // ... other posts would be here
];

async function getPostBySlug(slug: string) {
  // Find the post in our mock data
  const post = posts.find((p) => p.slug === slug);
  return post;
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container mx-auto py-16">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">{post.title}</h1>
        <p className="text-muted-foreground">
          Published on {new Date(post.publishedAt).toLocaleDateString()}
        </p>
      </header>

      <div className="relative h-96 w-full mb-12">
        <Image
          src={post.coverImage}
          alt={post.title}
          layout="fill"
          objectFit="cover"
          className="rounded-lg"
        />
      </div>

      <div
        className="prose dark:prose-invert lg:prose-xl mx-auto"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}

// Generate static paths for all posts
export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}