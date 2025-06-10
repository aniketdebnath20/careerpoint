
import { AnimatedCourseCard } from '@/components/AnimatedCourseCard'; // Updated import

const courses = [
  {
    id: '1',
    title: 'Web Development Bootcamp',
    description: 'Comprehensive training in modern web technologies including HTML, CSS, JavaScript, React, Node.js, and databases. Build real-world projects.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'web development',
    learnMoreLink: '/courses/web-development-bootcamp',
  },
  {
    id: '2',
    title: 'Data Science Fundamentals',
    description: 'Learn to analyze data, build machine learning models, and visualize insights using Python, Pandas, Scikit-learn, and Matplotlib.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'data science',
    learnMoreLink: '/courses/data-science-fundamentals',
  },
  {
    id: '3',
    title: 'Cybersecurity Essentials',
    description: 'Understand core cybersecurity concepts, threat landscapes, and defensive strategies. Covers network security, cryptography, and ethical hacking.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cyber security',
    learnMoreLink: '/courses/cybersecurity-essentials',
  },
  {
    id: '4',
    title: 'Cloud Computing with AWS',
    description: 'Master Amazon Web Services (AWS) for scalable and reliable cloud solutions. Explore EC2, S3, Lambda, RDS, and more.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cloud computing',
    learnMoreLink: '/courses/cloud-computing-aws',
  },
  {
    id: '5',
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile applications using React Native or native Android/iOS development with Kotlin/Swift.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'app development',
    learnMoreLink: '/courses/mobile-app-development',
  },
  {
    id: '6',
    title: 'UX/UI Design Principles',
    description: 'Learn the fundamentals of user experience and user interface design. Create intuitive and visually appealing digital products.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'ui ux',
    learnMoreLink: '/courses/ux-ui-design',
  },
];

export default function CoursesPage() {
  return (
    <div className="space-y-12"> {/* Increased spacing for better visual separation */}
      <section className="text-center py-8">
        <div className="overflow-hidden">
          <h1 className="text-4xl font-bold text-primary mb-4 animate-slide-in-from-bottom">Our Courses</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our wide range of courses designed to equip you with the skills needed for a successful career in technology.
        </p>
      </section>
      
      <section>
        {/* Using a 2-column grid for md and 3-column for lg as per thq-grid-2 suggestion, can be adjusted */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12"> {/* Increased gap */}
          {courses.map((course) => (
            <AnimatedCourseCard // Using the new animated card
              key={course.id}
              title={course.title}
              description={course.description}
              imageUrl={course.imageUrl}
              imageHint={course.imageHint}
              learnMoreLink={course.learnMoreLink}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
