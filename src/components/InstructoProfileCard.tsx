
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Linkedin } from 'lucide-react'; // Example social icon
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface InstructorProfileCardProps {
  name: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  qualifications: string[];
  experience: string;
  bio: string;
  socialLinks?: { platform: string; url: string }[];
}

export function InstructorProfileCard({ name, title, imageUrl, imageHint, qualifications, experience, bio, socialLinks }: InstructorProfileCardProps) {
  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow">
      <CardHeader className="items-center text-center">
        <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
          <AvatarImage src={imageUrl} alt={name} data-ai-hint={imageHint} />
          <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <CardTitle className="text-2xl">{name}</CardTitle>
        <CardDescription className="text-primary">{title}</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <div className="mb-4">
          <h4 className="font-semibold mb-1">Qualifications:</h4>
          <div className="flex flex-wrap justify-center gap-2">
            {qualifications.map((q, index) => (
              <Badge key={index} variant="secondary">{q}</Badge>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <h4 className="font-semibold mb-1">Experience:</h4>
          <p className="text-sm text-muted-foreground">{experience}</p>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{bio}</p>
        {socialLinks && socialLinks.length > 0 && (
          <div className="flex justify-center space-x-2"> {/* Adjusted space-x for slightly larger buttons */}
            {socialLinks.map(link => (
              <Button
                key={link.platform}
                variant="ghost"
                size="icon"
                asChild
                className="text-muted-foreground hover:text-primary rounded-full w-9 h-9" /* Custom size and hover */
                aria-label={`${name}'s ${link.platform} profile`}
              >
                <Link href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.platform.toLowerCase() === 'linkedin' && <Linkedin />} {/* Icon size will be handled by Button's default for size="icon" */}
                  {/* Add more social icons as needed, ensuring they are from lucide-react */}
                </Link>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
