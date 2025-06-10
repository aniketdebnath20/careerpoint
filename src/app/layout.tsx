
import type {Metadata} from 'next';
import { Inter } from 'next/font/google'; // Changed from Geist to Inter
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ // Changed font variable
  variable: '--font-inter', // Changed CSS variable name
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Career Point Hub',
  description: 'Your Gateway to Excellence in Tech Education',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}> {/* Applied new font variable */}
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow container mx-auto px-2.5 sm:px-6 lg:px-[30px] py-8">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
