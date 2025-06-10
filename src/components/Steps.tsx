
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

interface StepsProps {
  step1Title?: string;
  step1Description?: string;
  step2Title?: string;
  step2Description?: string;
  step3Title?: string;
  step3Description?: string;
  step4Title?: string;
  step4Description?: string;
}

const Steps: React.FC<StepsProps> = ({
  step1Title = "Explore Our Institution",
  step1Description = "Discover our institution's mission, vision, and the range of courses and services we offer.",
  step2Title = "Choose Your Course",
  step2Description = "Browse through our list of computer courses, each designed to enhance your skills and knowledge.",
  step3Title = "Earn Your Certificate",
  step3Description = "Successfully complete your chosen course and receive a certificate to showcase your achievement.",
  step4Title = "Enjoy Student Benefits",
  step4Description = "Avail of our student benefits including lifetime student ID, free notes, and access to highly qualified staff.",
}) => {
  const stepsData = [
    { title: step1Title, description: step1Description, number: "01", rotation: "-rotate-2", colorClass: "text-primary" },
    { title: step2Title, description: step2Description, number: "02", rotation: "rotate-2", colorClass: "text-accent" },
    { title: step3Title, description: step3Description, number: "03", rotation: "-rotate-2", colorClass: "text-primary" },
    { title: step4Title, description: step4Description, number: "04", rotation: "rotate-2", colorClass: "text-accent" },
  ];

  return (
    <div className="py-12 md:py-20"> {/* Original: thq-section-padding */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8"> {/* Original: steps-max-width thq-section-max-width */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16"> {/* Original: steps-container2 thq-grid-2 */}
          {/* Left Column: Section Header */}
          <div className="md:sticky md:top-24 lg:top-28 h-fit flex flex-col gap-6"> {/* Original: steps-section-header, sticky with adjusted top */}
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              How Career Point Hub Works
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Follow these simple steps to kickstart your learning journey with us and unlock a world of technological expertise and career opportunities.
            </p>
            <div className="mt-4"> {/* Original: steps-actions */}
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/courses">Explore Courses Now</Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Step Cards */}
          <div className="space-y-8"> {/* Effectively steps-container3 */}
            {stepsData.map((step, index) => (
              <Card 
                key={index} 
                className={`shadow-xl p-6 md:p-8 relative overflow-hidden bg-card sticky top-24 ${step.rotation}`} /* sticky on all screens, adjusted top */
              >
                <CardHeader className="p-0 mb-3">
                  <CardTitle className="text-xl md:text-2xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
                <div className={`absolute top-3 right-3 md:top-4 md:right-4 text-4xl md:text-5xl font-bold opacity-10 ${step.colorClass} select-none`}>
                  {step.number}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Steps;
