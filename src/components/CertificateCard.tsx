import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award } from 'lucide-react';

interface CertificateCardProps {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  detailsLink?: string;
}

export function CertificateCard({ title, description, imageUrl, imageHint, detailsLink = "#" }: CertificateCardProps) {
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
        <div className="flex items-center gap-2 mb-2">
          <Award className="h-6 w-6 text-accent" />
          <CardTitle className="text-xl">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {/* Additional certificate details can go here */}
      </CardContent>
      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={detailsLink}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
