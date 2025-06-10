
import { CertificateCard } from '@/components/CertificateCard';

const certificates = [
  {
    id: '1',
    title: 'Certified Web Developer',
    description: 'Demonstrates proficiency in front-end and back-end web development technologies and best practices.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'certificate document',
    detailsLink: '/certificates/certified-web-developer',
  },
  {
    id: '2',
    title: 'Data Analyst Professional',
    description: 'Validates skills in data collection, cleaning, analysis, visualization, and interpretation using industry-standard tools.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'data award',
    detailsLink: '/certificates/data-analyst-professional',
  },
  {
    id: '3',
    title: 'Network Security Expert',
    description: 'Recognizes expertise in designing, implementing, and managing secure network infrastructures against cyber threats.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'security badge',
    detailsLink: '/certificates/network-security-expert',
  },
   {
    id: '4',
    title: 'Cloud Solutions Architect',
    description: 'Certifies ability to design and deploy scalable, highly available, and fault-tolerant systems on cloud platforms.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cloud certificate',
    detailsLink: '/certificates/cloud-solutions-architect',
  },
];

export default function CertificatesPage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <div className="overflow-hidden">
          <h1 className="text-4xl font-bold text-primary mb-4 animate-slide-in-from-bottom">Our Certifications</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Validate your skills and boost your career with our industry-recognized certifications.
        </p>
      </section>
      
      <section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              title={certificate.title}
              description={certificate.description}
              imageUrl={certificate.imageUrl}
              imageHint={certificate.imageHint}
              detailsLink={certificate.detailsLink}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
