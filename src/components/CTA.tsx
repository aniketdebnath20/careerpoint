
import React from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface CTAProps {
  heading1?: string;
  content1?: string;
  action1?: string;
  actionLink?: string;
}

const CTA: React.FC<CTAProps> = ({
  heading1 = "Join Us Today!",
  content1 = "Explore our range of computer courses and start your journey towards a successful career in IT.",
  action1 = "Enroll Now",
  actionLink = "/courses",
}) => {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary p-1 rounded-lg transform rotate-1 hover:scale-105 transition-transform duration-300 ease-in-out">
          <div className="bg-card p-1 rounded-lg transform -rotate-2">
            <div className="bg-primary/5 rounded-lg p-10 sm:p-16 md:p-20 transform rotate-1 hover:bg-foreground hover:text-primary-foreground transition-all duration-300 ease-in-out group">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
                <div className="space-y-4 text-center md:text-left md:flex-grow">
                  <h2 className="text-3xl md:text-4xl font-bold text-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {heading1}
                  </h2>
                  <p className="text-lg text-muted-foreground group-hover:text-gray-300 transition-colors duration-300">
                    {content1}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground group-hover:bg-background group-hover:text-foreground transition-colors duration-300 w-full sm:w-auto">
                    <Link href={actionLink}>{action1}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
