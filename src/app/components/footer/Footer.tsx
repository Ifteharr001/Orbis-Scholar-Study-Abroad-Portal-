"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube, Music2, MapPin, Phone, Mail, Send, ArrowRight, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import footerLogo from "@/assets/logo-footer.png";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import RedditIcon from "@/app/components/social/RedditIcon";

const Footer = () => {
  const quickLinks = [
    { title: "Home", href: "/" },
    { title: "Partner Universities", href: "/universities" },
    { title: "Scholarships", href: "/scholarships" },
    { title: "Success Stories", href: "/about/success-stories" },
    { title: "Contact Us", href: "/contact" },
  ];

  const services = [
    { title: "Admission Assistance", href: "/services/695fce0a98bd3056f18d1c94" },
    { title: "Visa Support", href: "/services/695fce5f98bd3056f18d1c99" },
    { title: "Scholarship Guidance", href: "/services/695fce6c98bd3056f18d1c9e" },
    { title: "Career Counseling", href: "/services" },
    { title: "Airport Pickup", href: "/services" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/orbischolarcn", label: "OrbiScholar on Instagram" },
    { icon: Youtube, href: "https://www.youtube.com/@OrbiScholarcn", label: "OrbiScholar on YouTube" },
    { icon: Twitter, href: "https://x.com/orbischolar", label: "OrbiScholar on X" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/orbi-scholar-248a28454", label: "OrbiScholar on LinkedIn" },
    { icon: Music2, href: "https://www.tiktok.com/@orbischolar", label: "OrbiScholar on TikTok" },
    { icon: null, href: "https://www.reddit.com/user/OrbiScholar/", label: "OrbiScholar on Reddit" },
  ];

  const facebookPages = [
    { title: "OrbiScholar Global", href: "https://www.facebook.com/OrbiScholarcn" },
    { title: "OrbiScholar Rajshahi", href: "https://www.facebook.com/orbischolarbangladesh" },
    { title: "OrbiScholar Dhaka", href: "https://www.facebook.com/OrbiScholar.Dhaka" },
  ];

  return (
    <footer className="bg-foreground text-background">
    
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
    
          <div className="min-w-0 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
       <Image 
            src={footerLogo} 
            alt="Orbis Scholar Logo" 
            width={500} 
            height={150} 
            className="mb-4 h-14 w-auto object-contain" 
            priority
            quality={100} 
          />
        </Link>
            <p className="text-background/70 mb-6 max-w-sm">
              Your trusted partner for international education. We help students achieve their dreams of studying at top universities worldwide.
            </p>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Subscribe to Newsletter</h4>
              <div className="flex w-full items-center gap-2">
                <Input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  aria-label="Email address for newsletter"
                  className="min-w-0 flex-1 bg-background/10 border-background/20 text-background placeholder:text-background/50"
                />
                <Button
                  type="button"
                  size="icon"
                  aria-label="Subscribe to newsletter"
                  className="bg-gradient-secondary shrink-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-primary transition-colors"
                    aria-label="Choose an OrbiScholar Facebook page"
                  >
                    <Facebook className="h-5 w-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {facebookPages.map((page) => (
                    <DropdownMenuItem key={page.title} asChild>
                      <a
                        href={page.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cursor-pointer"
                      >
                        {page.title}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  {social.icon ? (
                    <social.icon className="h-5 w-5" />
                  ) : (
                    <RedditIcon className="h-5 w-5" />
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <Link
                    href={service.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="font-medium text-background">Head Office</li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-secondary mt-0.5" />
                <span className="text-background/70">Room 602, Angli Building, Lane 697, Guangfulin Road, Songjiang District, Shanghai, China</span>
              </li>
              <li>
                <a href="tel:+8613122133712" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                  <Phone className="h-5 w-5 shrink-0 text-secondary" />
                  +86 131 2213 3712
                </a>
              </li>
              <li>
                <a href="mailto:support@orbitscholar.com" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                  <Mail className="h-5 w-5 shrink-0 text-secondary" />
                  support@orbitscholar.com
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-sm font-medium text-secondary hover:text-background transition-colors"
                >
                  View all offices
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm text-center md:text-left">
            © {new Date().getFullYear()} TechByBee. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-background/60 hover:text-background transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-background/60 hover:text-background transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;