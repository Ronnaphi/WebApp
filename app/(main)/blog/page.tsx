import PostCard from '@/components/ui/post-card';

const posts = [
  {
    slug: 'the-importance-of-professional-security',
    title: 'The Importance of Professional Security in Today\'s World',
    excerpt: 'In an era of increasing uncertainty, professional security services are no longer a luxury but a necessity for businesses and communities...',
    coverImage: 'https://images.unsplash.com/photo-1517404215738-15263e9f9178?q=80&w=2070&auto=format&fit=crop',
    publishedAt: '2024-10-25',
  },
  {
    slug: 'choosing-the-right-security-partner',
    title: '5 Tips for Choosing the Right Security Partner',
    excerpt: 'Selecting a security provider is a critical decision. Here are five key factors to consider to ensure you choose a partner that meets your needs...',
    coverImage: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop',
    publishedAt: '2024-10-18',
  },
  {
    slug: 'cctv-surveillance-best-practices',
    title: 'CCTV Surveillance: Best Practices for Maximum Effectiveness',
    excerpt: 'A well-implemented CCTV system is a powerful deterrent. This post covers best practices for camera placement, monitoring, and maintenance...',
    coverImage: 'https://images.unsplash.com/photo-1578392958383-c7a434b949b2?q=80&w=2070&auto=format&fit=crop',
    publishedAt: '2024-10-11',
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">From the Blog</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Security insights, tips, and company news.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <PostCard key={post.slug} {...post} />
        ))}
      </div>
    </div>
  );
}