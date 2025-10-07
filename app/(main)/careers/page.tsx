import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';

const jobListings = [
  {
    title: 'Security Guard',
    location: 'Bangkok',
    type: 'Full-time',
    description: 'Seeking vigilant and responsible individuals to join our team as on-site security guards. Must have a strong sense of integrity and be physically fit.'
  },
  {
    title: 'Mobile Patrol Officer',
    location: 'Chonburi',
    type: 'Full-time',
    description: 'Responsible for patrolling designated areas in a company vehicle. Requires a valid driver\'s license and a clean driving record.'
  },
  {
    title: 'Security Supervisor',
    location: 'Bangkok',
    type: 'Full-time',
    description: 'Experienced security professional needed to lead a team of guards, manage schedules, and act as the primary point of contact for clients.'
  }
];

export default function CareersPage() {
  return (
    <div className="container mx-auto py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Join Our Team</h1>
        <p className="text-lg text-muted-foreground mt-2">
          We are always looking for talented and dedicated professionals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {jobListings.map((job, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{job.title}</CardTitle>
              <CardDescription>{job.location} - {job.type}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{job.description}</p>
              <Button asChild>
                <Link href={`/careers/apply?job=${encodeURIComponent(job.title)}`}>Apply Now</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center bg-gray-100 dark:bg-gray-900 p-8 rounded-lg">
        <h2 className="text-2xl font-bold">Don't See a Role For You?</h2>
        <p className="text-muted-foreground mt-2 mb-4">
          We are always open to connecting with talented individuals. Submit your CV, and we will contact you if a suitable position becomes available.
        </p>
        <Button size="lg">Submit Your CV</Button>
      </div>
    </div>
  );
}