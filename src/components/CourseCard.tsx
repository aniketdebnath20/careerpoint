// This component is no longer used directly by the /courses page as of the last update.
// It's kept here in case it's needed for other parts of the application or for future reference.
// If it's definitively not needed, it can be deleted.
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface CourseCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  learnMoreLink?: string;
}

export function CourseCard({ title, description, imageUrl, imageHint, learnMoreLink = "#" }: CourseCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full flex flex-col">
      <Image 
        src={imageUrl} 
        alt={title} 
        width={600} 
        height={400} 
        className="w-full h-48 object-cover"
        data-ai-hint={imageHint}
      />
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {/* Additional content can go here if needed */}
      </CardContent>
      <CardFooter>
        <Button asChild variant="default" className="w-full bg-primary hover:bg-primary/90">
          <Link href={learnMoreLink}>Learn More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
