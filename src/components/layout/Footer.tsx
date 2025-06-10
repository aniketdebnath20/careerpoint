
import { Logo } from '@/components/Logo';
import Link from 'next/link';
import { Phone, Facebook, Instagram, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10 text-center md:text-left">
          {/* Section 1: Logo and Contact */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              Empowering your journey in the world of technology with cutting-edge education.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <Phone className="h-5 w-5 text-primary" />
              <a href="tel:+1234567890" className="text-sm hover:text-primary transition-colors">
                +1 (234) 567-890
              </a>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm hover:text-primary transition-colors">About Us & Instructors</Link></li>
              <li><Link href="/courses" className="text-sm hover:text-primary transition-colors">Our Courses</Link></li>
              <li><Link href="/services" className="text-sm hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/certificates" className="text-sm hover:text-primary transition-colors">Certifications</Link></li>
            </ul>
          </div>

          {/* Section 3: Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary mb-3">Connect With Us</h3>
            <div className="flex space-x-3 justify-center md:justify-start">
              <Button variant="outline" size="icon" asChild className="text-muted-foreground hover:text-primary hover:border-primary rounded-lg">
                <Link href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <Facebook className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild className="text-muted-foreground hover:text-primary hover:border-primary rounded-lg">
                <Link href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild className="text-muted-foreground hover:text-primary hover:border-primary rounded-lg">
                <Link href="#" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <MessageSquare className="h-5 w-5" />
                </Link>
              </Button>
            </div>
             <p className="text-xs text-muted-foreground pt-2">
              Follow us on social media for the latest updates and news.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Career Point Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
