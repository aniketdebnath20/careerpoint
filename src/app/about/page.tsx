
import { InstructorProfileCard } from '@/components/InstructoProfileCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, BookOpenCheck, Goal, Eye, Target } from 'lucide-react'; // Added Eye, Target
import * as React from 'react';

const instructors = [
  {
    id: '1',
    name: 'Dr. Eleanor Vance',
    title: 'Lead Instructor, Web Development',
    imageUrl: 'https://placehold.co/200x200.png',
    imageHint: 'woman teacher',
    qualifications: ['PhD in Computer Science', 'Certified Web Professional'],
    experience: '12+ years in web development and education.',
    bio: 'Dr. Vance is passionate about empowering students with cutting-edge web technologies and fostering a love for coding.',
    socialLinks: [{ platform: 'linkedin', url: '#' }],
  },
  {
    id: '2',
    name: 'Marcus Chen',
    title: 'Senior Instructor, Data Science',
    imageUrl: 'https://placehold.co/200x200.png',
    imageHint: 'man instructor',
    qualifications: ['MSc in Data Analytics', 'AWS Certified Data Analytics'],
    experience: '8+ years as a data scientist and corporate trainer.',
    bio: 'Marcus brings real-world data challenges into the classroom, helping students master the art of data-driven decision making.',
    socialLinks: [{ platform: 'linkedin', url: '#' }],
  },
  {
    id: '3',
    name: 'Aisha Khan',
    title: 'Instructor, Cybersecurity',
    imageUrl: 'https://placehold.co/200x200.png',
    imageHint: 'person cybersecurity',
    qualifications: ['CISSP', 'CEH (Certified Ethical Hacker)'],
    experience: '10+ years in cybersecurity operations and consultancy.',
    bio: 'Aisha is dedicated to training the next generation of cybersecurity professionals to protect digital assets and infrastructure.',
    socialLinks: [{ platform: 'linkedin', url: '#' }],
  },
];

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


export default function AboutUsPage() {
  return (
    <div className="space-y-12">
      <section className="text-center px-2 py-12 md:py-16 bg-card rounded-lg shadow-lg">
        <div className="overflow-hidden">
          <h1 className="text-4xl font-bold text-primary mb-6 animate-slide-in-from-bottom">About Career Point Hub</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Career Point Hub was founded with a mission to bridge the tech skills gap by providing accessible, high-quality education. We believe in practical learning, mentorship, and continuous innovation to prepare our students for the future of technology.
        </p>
      </section>

      {/* Guiding Principles Section (Vision & Mission) */}
      <section className="py-12">
        <h2 className="text-3xl font-semibold text-center mb-10 text-primary">Guiding Principles</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <Card className="group text-center bg-card rounded-lg p-6 shadow-lg hover:shadow-2xl border border-border hover:border-primary transform hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
            <CardHeader className="items-center pt-2 pb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Eye className="h-8 w-8" />
              </div>
              <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-0">
              <CardDescription className="text-muted-foreground text-sm">
                To be a leading global institution for technology education, recognized for excellence in training, innovation, and career transformation.
              </CardDescription>
            </CardContent>
          </Card>

          {/* Mission Card */}
          <Card className="group text-center bg-card rounded-lg p-6 shadow-lg hover:shadow-2xl border border-border hover:border-primary transform hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
            <CardHeader className="items-center pt-2 pb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Target className="h-8 w-8" />
              </div>
              <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pt-0">
              <CardDescription className="text-muted-foreground text-sm">
                To empower individuals with the knowledge, skills, and mindset to thrive in the digital age through comprehensive, industry-relevant tech programs and a supportive learning environment.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-8">
        <h2 className="text-3xl font-semibold text-center mb-10 text-primary">Our Achievements</h2>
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

      <section>
        <h2 className="text-3xl font-semibold text-center mb-10">Meet Our Instructors</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor) => (
            <InstructorProfileCard
              key={instructor.id}
              name={instructor.name}
              title={instructor.title}
              imageUrl={instructor.imageUrl}
              imageHint={instructor.imageHint}
              qualifications={instructor.qualifications}
              experience={instructor.experience}
              bio={instructor.bio}
              socialLinks={instructor.socialLinks}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
