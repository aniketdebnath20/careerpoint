

import * as React from 'react'; // Imported React for React.cloneElement
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Lightbulb, Users, Award, BookOpenCheck, Goal } from "lucide-react"; // Added Award, BookOpenCheck, Goal
import Image from "next/image";
import Link from "next/link";
import Steps from "@/components/Steps"; // Import the new Steps component
import CTA from "@/components/CTA"; // Import the new CTA component
import { TestimonialSection } from "@/components/TestimonialSection"; // Import TestimonialSection

const achievements = [
  {
    icon: <Award />, 
    title: "10,000+ Graduates",
    description: "Successfully trained and certified thousands of students worldwide.",
  },
  {
    icon: <Users />,
    title: "Expert Instructors",
    description: "Learn from seasoned professionals with extensive industry experience.",
  },
  {
    icon: <BookOpenCheck />,
    title: "Industry-Relevant Courses",
    description: "Curriculum designed to meet the demands of the modern tech landscape.",
  },
  {
    icon: <Goal />,
    title: "High Placement Rate",
    description: "Our graduates are highly sought after by leading tech companies.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12 md:py-20 bg-card rounded-lg shadow-lg">
        <div className="container mx-auto px-4">
          
          <div className="flex flex-col items-center">

            <div className="overflow-hidden">
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 animate-slide-in-from-bottom">
                Welcome to Career Point Hub
              </h1>
            </div>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Your gateway to excellence in tech education. We provide cutting-edge courses, expert mentorship, and a vibrant learning community to help you achieve your career goals in the ever-evolving world of technology.
            </p>

          </div>
          <div className="space-x-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/courses">Explore Courses</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-semibold text-center mb-10">Why Choose Career Point Hub?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="group text-center bg-card rounded-lg p-6 shadow-lg hover:shadow-2xl border border-border hover:border-primary transform hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
            <CardHeader className="items-center text-center pt-4 pb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Lightbulb className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl text-foreground group-hover:text-primary transition-colors">Expert-Led Curriculum</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-0">
              <p className="text-muted-foreground text-center">
                Learn from industry professionals with real-world experience, using a curriculum designed for today's tech demands.
              </p>
            </CardContent>
          </Card>
          <Card className="group text-center bg-card rounded-lg p-6 shadow-lg hover:shadow-2xl border border-border hover:border-primary transform hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
            <CardHeader className="items-center text-center pt-4 pb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Users className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl text-foreground group-hover:text-primary transition-colors">Supportive Community</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-0">
              <p className="text-muted-foreground text-center">
                Join a network of passionate learners and mentors. Collaborate, share, and grow together.
              </p>
            </CardContent>
          </Card>
          <Card className="group text-center bg-card rounded-lg p-6 shadow-lg hover:shadow-2xl border border-border hover:border-primary transform hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
            <CardHeader className="items-center text-center pt-4 pb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <CheckCircle className="h-8 w-8" />
              </div>
              <CardTitle className="text-2xl text-foreground group-hover:text-primary transition-colors">Career Focused</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-0">
              <p className="text-muted-foreground text-center">
                Gain practical skills and certifications that employers value, preparing you for a successful tech career.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Steps />

      <TestimonialSection /> 

      <CTA 
        heading1="Ready to Elevate Your Tech Skills?"
        content1="Dive into our comprehensive courses designed by industry experts. Whether you're starting out or leveling up, Career Point Hub is your partner in success."
        action1="Explore All Courses"
        actionLink="/courses"
      />

      <section className="py-12">
        <h2 className="text-3xl font-semibold text-center mb-10 text-primary">Our Key Achievements</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, index) => (
            <Card 
              key={index} 
              className="group text-center bg-card rounded-lg p-6 shadow-lg hover:shadow-2xl border border-border hover:border-primary transform hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
            >
              <CardHeader className="items-center pt-2 pb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  {React.cloneElement(achievement.icon, { className: "h-8 w-8" })}
                </div>
                <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                  {achievement.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow pt-0">
                <CardDescription className="text-muted-foreground text-sm">
                  {achievement.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-12 bg-card rounded-lg shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold mb-6">Ready to Start Your Tech Journey?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Discover the services and resources we offer to support your learning and career growth.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/services">View Our Services</Link>
          </Button>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-semibold text-center mb-10">Featured Courses</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Example Featured Courses - Can be dynamic later */}
          <Card className="overflow-hidden shadow-md hover:shadow-xl transition-shadow">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Web Development" 
              width={600} 
              height={400} 
              className="w-full h-48 object-cover"
              data-ai-hint="programming web" 
            />
            <CardHeader>
              <CardTitle>Web Development Bootcamp</CardTitle>
              <CardDescription>Master front-end and back-end technologies.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/courses/web-development-bootcamp">Learn More &rarr;</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="overflow-hidden shadow-md hover:shadow-xl transition-shadow">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Data Science" 
              width={600} 
              height={400} 
              className="w-full h-48 object-cover"
              data-ai-hint="data analytics"
            />
            <CardHeader>
              <CardTitle>Data Science Fundamentals</CardTitle>
              <CardDescription>Unlock insights from data with Python and SQL.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/courses/data-science-fundamentals">Learn More &rarr;</Link>
              </Button>
            </CardContent>
          </Card>
           <Card className="overflow-hidden shadow-md hover:shadow-xl transition-shadow">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Cybersecurity" 
              width={600} 
              height={400} 
              className="w-full h-48 object-cover"
              data-ai-hint="cyber security"
            />
            <CardHeader>
              <CardTitle>Cybersecurity Essentials</CardTitle>
              <CardDescription>Protect systems and data from cyber threats.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="link" className="p-0 text-primary">
                <Link href="/courses/cybersecurity-essentials">Learn More &rarr;</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
