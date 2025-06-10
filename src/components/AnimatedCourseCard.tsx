
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface AnimatedCourseCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  learnMoreLink?: string;
}

export function AnimatedCourseCard({ title, description, imageUrl, imageHint, learnMoreLink = "#" }: AnimatedCourseCardProps) {
  return (
    <div className="rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out group h-full bg-card">
      <Card className="overflow-hidden h-full flex flex-col">
        <Image
          src={imageUrl}
          alt={title}
          width={600}
          height={300}
          className="w-full h-48 object-cover"
          data-ai-hint={imageHint}
        />
        <CardHeader>
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{title}</CardTitle>
          <CardDescription className="text-sm h-20 overflow-hidden text-ellipsis">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {/* Future content can go here */}
        </CardContent>
        <CardFooter>
          <Button asChild variant="default" className="w-full bg-primary hover:bg-primary/90 group-hover:bg-accent group-hover:text-accent-foreground transition-colors duration-300">
            <Link href={learnMoreLink}>Learn More</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
