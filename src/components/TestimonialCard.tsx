
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface TestimonialCardProps {
  authorName: string;
  authorPosition: string;
  authorImageSrc: string;
  authorImageAlt: string;
  review: string;
  imageHint?: string;
}

export function  TestimonialCard({
  authorName,
  authorPosition,
  authorImageSrc,
  authorImageAlt,
  review,
  imageHint
}: TestimonialCardProps) {
  return (
    <div className="bg-secondary p-1 rounded-lg transform rotate-1 hover:scale-105 transition-transform duration-300 ease-in-out group">
      <div className="bg-card p-1 rounded-lg transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 ease-in-out">
        <Card className="shadow-lg h-full flex flex-col transform rotate-1 group-hover:rotate-0 transition-transform duration-300 ease-in-out p-6">
          <CardHeader className="p-0 mb-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary">
                <AvatarImage src={authorImageSrc} alt={authorImageAlt} data-ai-hint={imageHint} />
                <AvatarFallback>{authorName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">{authorName}</CardTitle>
                <CardDescription className="text-sm">{authorPosition}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-grow">
            <p className="text-sm text-muted-foreground italic">&quot;{review}&quot;</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
