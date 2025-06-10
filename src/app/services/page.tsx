
import { ServiceCard } from '@/components/ServiceCard';
import { BookCopy, Briefcase, Clock, Users2 } from 'lucide-react';

const services = [
  {
    id: '1',
    title: 'Lifetime Practice ID',
    description: 'Get lifetime access to our practice labs and resources to hone your skills even after course completion.',
    Icon: Clock,
  },
  {
    id: '2',
    title: 'Comprehensive Notes & Resources',
    description: 'Access well-structured notes, E-books, and learning materials curated by industry experts.',
    Icon: BookCopy,
  },
  {
    id: '3',
    title: 'Expert Staff Support',
    description: 'Our highly qualified and experienced instructors are dedicated to providing personalized guidance and support.',
    Icon: Users2,
  },
  {
    id: '4',
    title: 'Career Guidance & Placement Assistance',
    description: 'Receive support with resume building, interview preparation, and job placement opportunities.',
    Icon: Briefcase,
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <div className="overflow-hidden">
          <h1 className="text-4xl font-bold text-primary mb-4 animate-slide-in-from-bottom">Services We Offer</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We are committed to providing a comprehensive learning experience with services designed for your success.
        </p>
      </section>
      
      <section>
        <div className="grid md:grid-cols-2 gap-10"> {/* Increased gap from gap-8 to gap-10 */}
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              Icon={service.Icon}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
