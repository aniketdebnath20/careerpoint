
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

// Extended course data - In a real app, this would come from a CMS, database, or shared data file.
const detailedCoursesData = [
  {
    slug: 'web-development-bootcamp',
    id: '1',
    title: 'Web Development Bootcamp',
    shortDescription: 'Comprehensive training in modern web technologies including HTML, CSS, JavaScript, React, Node.js, and databases. Build real-world projects.',
    longDescription: 'Our Web Development Bootcamp is an immersive program designed to transform beginners into job-ready full-stack developers. You will gain hands-on experience with the entire web development lifecycle, from conceptualization and design to deployment and maintenance. We focus on practical skills, real-world projects, and collaborative learning to ensure you are prepared for the demands of the tech industry.',
    imageUrl: 'https://placehold.co/800x500.png',
    imageHint: 'web development code',
    keyTopics: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React & Redux', 'Node.js & Express', 'Databases (SQL & NoSQL)', 'API Development', 'Git & GitHub', 'Deployment'],
    duration: '12 Weeks',
  },
  {
    slug: 'data-science-fundamentals',
    id: '2',
    title: 'Data Science Fundamentals',
    shortDescription: 'Learn to analyze data, build machine learning models, and visualize insights using Python, Pandas, Scikit-learn, and Matplotlib.',
    longDescription: 'Unlock the power of data with our Data Science Fundamentals course. This program introduces you to the core concepts and tools of data analysis, machine learning, and data visualization. You will learn how to process and interpret complex datasets, build predictive models, and communicate your findings effectively using Python and its powerful libraries.',
    imageUrl: 'https://placehold.co/800x500.png',
    imageHint: 'data analytics chart',
    keyTopics: ['Python for Data Science', 'Pandas & NumPy', 'Data Visualization (Matplotlib, Seaborn)', 'Statistical Analysis', 'Machine Learning Basics (Scikit-learn)', 'Data Cleaning & Preprocessing'],
    duration: '10 Weeks',
  },
  {
    slug: 'cybersecurity-essentials',
    id: '3',
    title: 'Cybersecurity Essentials',
    shortDescription: 'Understand core cybersecurity concepts, threat landscapes, and defensive strategies. Covers network security, cryptography, and ethical hacking.',
    longDescription: 'In an increasingly digital world, cybersecurity is paramount. Our Cybersecurity Essentials course provides a comprehensive overview of the principles, technologies, and practices required to protect digital assets. You will explore various threat vectors, learn about defensive mechanisms, and understand the fundamentals of ethical hacking and incident response.',
    imageUrl: 'https://placehold.co/800x500.png',
    imageHint: 'cyber security shield',
    keyTopics: ['Network Security', 'Cryptography', 'Ethical Hacking', 'Web Application Security', 'Risk Management', 'Incident Response', 'Security Policies'],
    duration: '8 Weeks',
  },
  {
    slug: 'cloud-computing-aws',
    id: '4',
    title: 'Cloud Computing with AWS',
    shortDescription: 'Master Amazon Web Services (AWS) for scalable and reliable cloud solutions. Explore EC2, S3, Lambda, RDS, and more.',
    longDescription: 'Dive into the world of cloud computing with Amazon Web Services (AWS), the leading cloud platform. This course covers essential AWS services, architecture best practices, and hands-on labs to help you design, deploy, and manage scalable and fault-tolerant applications in the cloud. Prepare for AWS certification and a career in cloud technologies.',
    imageUrl: 'https://placehold.co/800x500.png',
    imageHint: 'cloud infrastructure',
    keyTopics: ['AWS Core Services (EC2, S3, VPC)', 'Databases on AWS (RDS, DynamoDB)', 'Serverless (Lambda)', 'Networking & Security', 'DevOps on AWS', 'Cost Optimization'],
    duration: '10 Weeks',
  },
  {
    slug: 'mobile-app-development',
    id: '5',
    title: 'Mobile App Development',
    shortDescription: 'Build cross-platform mobile applications using React Native or native Android/iOS development with Kotlin/Swift.',
    longDescription: 'Learn to create engaging and performant mobile applications for Android and iOS. This course offers tracks for both cross-platform development with React Native and native development using Swift (iOS) or Kotlin (Android). You will cover UI/UX principles for mobile, API integration, and app store deployment.',
    imageUrl: 'https://placehold.co/800x500.png',
    imageHint: 'mobile app interface',
    keyTopics: ['React Native (Cross-Platform)', 'Swift & Xcode (iOS)', 'Kotlin & Android Studio (Android)', 'UI/UX for Mobile', 'API Integration', 'State Management', 'App Deployment'],
    duration: '14 Weeks',
  },
  {
    slug: 'ux-ui-design',
    id: '6',
    title: 'UX/UI Design Principles',
    shortDescription: 'Learn the fundamentals of user experience and user interface design. Create intuitive and visually appealing digital products.',
    longDescription: 'Master the art and science of creating user-centered digital experiences. Our UX/UI Design Principles course covers the entire design process, from user research and wireframing to prototyping and usability testing. You will learn to use industry-standard tools and develop a strong portfolio of design projects.',
    imageUrl: 'https://placehold.co/800x500.png',
    imageHint: 'ui design wireframe',
    keyTopics: ['User Research & Personas', 'Information Architecture', 'Wireframing & Prototyping', 'Visual Design Principles', 'Usability Testing', 'Interaction Design', 'Design Tools (Figma, Sketch)'],
    duration: '8 Weeks',
  },
];

interface CourseDetailPageProps {
  params: {
    courseSlug: string;
  };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { courseSlug } = params;
  const course = detailedCoursesData.find(c => c.slug === courseSlug);

  if (!course) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Button variant="outline" asChild>
          <Link href="/courses" className="inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Link>
        </Button>
      </div>

      <Card className="overflow-hidden shadow-xl">
        <div className="relative w-full h-64 md:h-96">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill // Changed from layout="fill" to fill for Next.js 13+ best practices with App Router
            style={{ objectFit: 'cover' }} // Changed from objectFit="cover" to style={{ objectFit: 'cover' }}
            data-ai-hint={course.imageHint}
            priority // Consider adding priority for LCP images
          />
        </div>
        <CardHeader className="p-6">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">{course.title}</h1>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">Duration: {course.duration}</Badge>
          </div>
          <CardDescription className="text-base text-muted-foreground">{course.shortDescription}</CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Course Overview</h2>
            <p className="text-muted-foreground leading-relaxed">
              {course.longDescription}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Key Topics You'll Learn</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {course.keyTopics.map((topic, index) => (
                <li key={index} className="flex items-center text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
        <CardFooter className="p-6 bg-muted/50">
          <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
            <Link href="#">Enroll in this Course</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

// Optional: Generate static params if you know all slugs at build time
// export async function generateStaticParams() {
//   return detailedCoursesData.map(course => ({
//     courseSlug: course.slug,
//   }));
// }

// Optional: Add metadata for each course page
// export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
//   const course = detailedCoursesData.find(c => c.slug === params.courseSlug);
//   if (!course) {
//     return {
//       title: 'Course Not Found',
//     };
//   }
//   return {
//     title: `${course.title} | Career Point Hub`,
//     description: course.shortDescription,
//   };
// }
