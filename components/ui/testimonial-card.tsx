import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const TestimonialCard = ({ quote, author, role, company }: TestimonialCardProps) => {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex-grow p-6">
        <blockquote className="italic text-muted-foreground">
          "{quote}"
        </blockquote>
      </CardContent>
      <CardFooter className="flex flex-col items-start p-6 pt-0 mt-auto">
        <p className="font-bold">{author}</p>
        <p className="text-sm text-muted-foreground">{role}, {company}</p>
      </CardFooter>
    </Card>
  );
};

export default TestimonialCard;