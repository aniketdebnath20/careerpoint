
import { TestimonialCard } from '@/components/TestimonialCard';

const testimonials = [
  {
    id: '1',
    authorName: 'Sarah L.',
    authorPosition: 'Web Development Graduate',
    authorImageSrc: 'https://placehold.co/80x80.png',
    authorImageAlt: 'Sarah L.',
    imageHint: 'happy student',
    review: 'Career Point Hub transformed my career. The Web Development Bootcamp was intense but incredibly rewarding. The instructors are top-notch!',
  },
  {
    id: '2',
    authorName: 'Michael B.',
    authorPosition: 'Data Science Alumnus',
    authorImageSrc: 'https://placehold.co/80x80.png',
    authorImageAlt: 'Michael B.',
    imageHint: 'professional man',
    review: 'The Data Science Fundamentals course provided me with the practical skills I needed. The project-based learning approach was fantastic.',
  },
  {
    id: '3',
    authorName: 'Jessica P.',
    authorPosition: 'Cybersecurity Professional',
    authorImageSrc: 'https://placehold.co/80x80.png',
    authorImageAlt: 'Jessica P.',
    imageHint: 'woman tech',
    review: 'I highly recommend the Cybersecurity Essentials program. The instructors are experts in their field and the curriculum is very current.',
  },
  {
    id: '4',
    authorName: 'David K.',
    authorPosition: 'Cloud Solutions Architect',
    authorImageSrc: 'https://placehold.co/80x80.png',
    authorImageAlt: 'David K.',
    imageHint: 'man architect',
    review: 'The AWS Cloud Computing course was comprehensive and helped me achieve my certification. The support from Career Point Hub was outstanding.',
  },
];

interface TestimonialSectionProps {
  heading?: string;
  subheading?: string;
}

export function TestimonialSection({
  heading = "What Our Students Say",
  subheading = "Hear from graduates who have transformed their careers with Career Point Hub.",
}: TestimonialSectionProps) {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">{heading}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{subheading}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              authorName={testimonial.authorName}
              authorPosition={testimonial.authorPosition}
              authorImageSrc={testimonial.authorImageSrc}
              authorImageAlt={testimonial.authorImageAlt}
              review={testimonial.review}
              imageHint={testimonial.imageHint}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
