
import { StudentCertificateCard } from '@/components/StudentCertificateCard';
import { Award } from 'lucide-react';

const studentCertificates = [
  {
    id: 'cert1',
    title: 'Certified Web Developer',
    courseName: 'Web Development Bootcamp',
    dateAwarded: 'June 15, 2023',
    downloadLink: '#', // Placeholder
  },
  {
    id: 'cert2',
    title: 'Data Analysis Fundamentals',
    courseName: 'Data Science Fundamentals',
    dateAwarded: 'August 22, 2023',
    downloadLink: '#', // Placeholder
  },
  {
    id: 'cert3',
    title: 'Cybersecurity Essentials Practitioner',
    courseName: 'Cybersecurity Essentials',
    dateAwarded: 'December 01, 2023',
    downloadLink: '#', // Placeholder
  },
];

export default function StudentCertificatesPage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <h1 className="text-4xl font-bold text-primary mb-2 flex items-center justify-center gap-3">
          <Award className="h-10 w-10" />
          My Certificates
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          View and download the certificates you have earned from Career Point Hub.
        </p>
      </section>

      {studentCertificates.length > 0 ? (
        <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studentCertificates.map((certificate) => (
            <StudentCertificateCard
              key={certificate.id}
              title={certificate.title}
              courseName={certificate.courseName}
              dateAwarded={certificate.dateAwarded}
              downloadLink={certificate.downloadLink}
            />
          ))}
        </section>
      ) : (
        <section className="text-center py-12">
          <p className="text-xl text-muted-foreground">You have not earned any certificates yet.</p>
        </section>
      )}
    </div>
  );
}
