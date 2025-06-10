
"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ChevronDown, UserCircle, Menu } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { NavLink } from './NavLink';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const LG_BREAKPOINT = 1024; 

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About Us' },
  { href: '/syllabus', label: 'Syllabus' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Effect to close mobile menu if window resizes to desktop view
  useEffect(() => {
    const handleResize = () => {
      // Only close if it's open and screen becomes large
      if (isMobileMenuOpen && window.innerWidth >= LG_BREAKPOINT) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    // Removed immediate call to handleResize() here.
    // The initial state (menu closed) and CSS (for trigger visibility) should handle initial render correctly.
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]); // isMobileMenuOpen is a dependency so handleResize has the latest state.

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          {/* Login Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <UserCircle className="mr-0 sm:mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Login</span>
                <ChevronDown className="ml-0 sm:ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href="/login/student">Student Login</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/login/staff">Staff Login</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Trigger - only on small screens */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px] sm:w-[300px] pt-8">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="mb-6 px-4">
                  <Logo />
                </div>
                <nav className="flex flex-col space-y-1 px-2">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <NavLink
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)} 
                        className="block px-3 py-2 text-base rounded-md hover:bg-accent hover:text-accent-foreground"
                      >
                        {item.label}
                      </NavLink>
                    </SheetClose>
                  ))}
                  <div className="pt-4 mt-3 border-t border-border">
                      <SheetClose asChild>
                          <NavLink
                            href="/login/student"
                            onClick={() => setIsMobileMenuOpen(false)} 
                            className="block px-3 py-2 text-base rounded-md hover:bg-accent hover:text-accent-foreground"
                          >Student Login</NavLink>
                      </SheetClose>
                       <SheetClose asChild>
                          <NavLink
                            href="/login/staff"
                            onClick={() => setIsMobileMenuOpen(false)} 
                            className="block px-3 py-2 text-base rounded-md hover:bg-accent hover:text-accent-foreground"
                          >Staff Login</NavLink>
                      </SheetClose>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
