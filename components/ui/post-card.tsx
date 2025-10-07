import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface PostCardProps {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
}

const PostCard = ({ slug, title, excerpt, coverImage, publishedAt }: PostCardProps) => {
  return (
    <Card className="flex flex-col overflow-hidden">
      <Link href={`/blog/${slug}`}>
        <div className="relative h-48 w-full">
          <Image
            src={coverImage}
            alt={title}
            layout="fill"
            objectFit="cover"
          />
        </div>
      </Link>
      <CardHeader>
        <CardTitle className="text-xl leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground mb-4">{excerpt}</p>
        <Button asChild variant="link" className="p-0">
          <Link href={`/blog/${slug}`}>Read More →</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default PostCard;