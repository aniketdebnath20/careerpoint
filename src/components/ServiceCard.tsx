
import type { LucideIcon } from 'lucide-react';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';

interface ServiceCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
}

export function ServiceCard({ title, description, Icon }: ServiceCardProps) {
  return (
    <Card className="group relative flex flex-col items-center text-center p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 bg-card border border-border hover:border-primary h-full">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
        <Icon className="h-8 w-8" />
      </div>
      <CardTitle className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
        {title}
      </CardTitle>
      <CardDescription className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </CardDescription>
    </Card>
  );
}
