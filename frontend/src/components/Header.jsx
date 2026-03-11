import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Facebook, Instagram, Youtube, ChevronDown } from 'lucide-react';
import { schoolInfo, admissionBanner } from '../mock';
import { Button } from './ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Admission Banner */}
      <div className="bg-primary text-primary-foreground py-3 text-center font-semibold">
        <div className="container mx-auto px-4">
          {admissionBanner.text} • {admissionBanner.subtext}
        </div>
      </div>

      {/* Top Bar */}
      <div className="bg-secondary py-2 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex gap-4 items-center">
              <a href={`tel:${schoolInfo.phone}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span className="hidden sm:inline">{schoolInfo.phone}</span>
              </a>
              <a href={`tel:${schoolInfo.phone2}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span className="hidden lg:inline">{schoolInfo.phone2}</span>
              </a>
              <a href={`mailto:${schoolInfo.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span className="hidden md:inline">{schoolInfo.email}</span>
              </a>
            </div>
            <div className="flex gap-3">
              <a href={schoolInfo.socialMedia.facebook} target="_blank" rel="noopener noreferrer" 
                 className="hover:text-primary transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href={schoolInfo.socialMedia.instagram} target="_blank" rel="noopener noreferrer"
                 className="hover:text-primary transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={schoolInfo.socialMedia.youtube} target="_blank" rel="noopener noreferrer"
                 className="hover:text-primary transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="h-14 w-14 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                DWPS
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{schoolInfo.name}</h1>
                <p className="text-xs text-muted-foreground">{schoolInfo.tagline}</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Home
              </Link>
              
              <div className="relative group">
                <button className="px-4 py-2 rounded-md hover:bg-secondary flex items-center gap-1">
                  About <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-md py-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/about" className="block px-4 py-2 hover:bg-secondary">About School</Link>
                  <Link to="/vision-mission" className="block px-4 py-2 hover:bg-secondary">Vision & Mission</Link>
                  <Link to="/management" className="block px-4 py-2 hover:bg-secondary">Management</Link>
                </div>
              </div>

              <Link
                to="/academics"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/academics') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Academics
              </Link>
              <Link
                to="/admissions"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/admissions') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Admissions
              </Link>
              <Link
                to="/facilities"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/facilities') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Facilities
              </Link>
              <Link
                to="/activities"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/activities') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Activities
              </Link>
              <Link
                to="/gallery"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/gallery') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Gallery
              </Link>
              <Link
                to="/news"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/news') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                News & Events
              </Link>
              <Link
                to="/career"
                className={`px-4 py-2 rounded-md transition-colors ${
                  isActive('/career') ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                }`}
              >
                Career
              </Link>
            </nav>

            <div className="hidden lg:block">
              <Link to="/contact">
                <Button>Contact Us</Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 border-t">
              <nav className="flex flex-col gap-2 mt-4">
                <Link to="/" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Home
                </Link>
                <Link to="/about" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  About School
                </Link>
                <Link to="/vision-mission" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Vision & Mission
                </Link>
                <Link to="/management" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Management
                </Link>
                <Link to="/academics" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Academics
                </Link>
                <Link to="/admissions" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Admissions
                </Link>
                <Link to="/facilities" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Facilities
                </Link>
                <Link to="/activities" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Activities & Clubs
                </Link>
                <Link to="/gallery" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Gallery
                </Link>
                <Link to="/news" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  News & Events
                </Link>
                <Link to="/career" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Career
                </Link>
                <Link to="/contact" className="px-4 py-2 hover:bg-secondary rounded-md" onClick={() => setMobileMenuOpen(false)}>
                  Contact Us
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
