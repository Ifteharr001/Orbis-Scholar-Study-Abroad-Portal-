import Link from "next/link";
import { Facebook, Youtube, Music2, MapPin, Phone, Mail, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo2.png";
import { Input } from "@/components/ui/input";
import Image from "next/image";

const Footer = () => {
  const quickLinks = [
    { title: "Home", href: "/" },
    { title: "Partner Universities", href: "/universities" },
    { title: "Scholarships", href: "/scholarships" },
    { title: "Success Stories", href: "/about/success-stories" },
    { title: "Contact Us", href: "/contact" },
  ];

  const services = [
    { title: "Admission Assistance", href: "/services/admission" },
    { title: "Visa Support", href: "/services/visa" },
    { title: "Scholarship Guidance", href: "/services/scholarship" },
    { title: "Career Counseling", href: "/services/career" },
    { title: "Airport Pickup", href: "/services/airport" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/orbischolarbangladesh", label: "OrbiScholar Bangladesh on Facebook" },
    { icon: Facebook, href: "https://www.facebook.com/OrbiScholar.Dhaka", label: "OrbiScholar Dhaka on Facebook" },
    { icon: Youtube, href: "https://youtube.com/@orbischolarcn?si=nTmcbzMgQR3Uwvwu", label: "OrbiScholar on YouTube" },
    { icon: Music2, href: "https://vm.tiktok.com/ZS95Rqydwy5gX-DB6Sa/", label: "OrbiScholar on TikTok" },
  ];

  const offices = [
    {
      name: "Head Office",
      address: "Room 602, Angli Building, Lane 697, Guangfulin Road, Songjiang District, Shanghai, China",
      phone: "+86 131 2213 3712",
      phoneHref: "tel:+8613122133712",
    },
    {
      name: "Rajshahi Office",
      address: "Swapnochura Plaza (2nd Floor), Kadirgonj, Rajshahi",
      phone: "01324-161736",
      phoneHref: "tel:01324161736",
    },
    {
      name: "Dhaka Office",
      address: "5th Floor, 1054 Tangail Tower (Metro Pillar: 295-296), Shewrapara, Begum Rokeya Sharani, Mirpur-1216, Dhaka",
      phone: "01324-161661",
      phoneHref: "tel:01324161661",
    },
    {
      name: "Pakistan Office",
      address: "Chak No. 229/RB, Makkuana, Tehsil Jaranwala, District Faisalabad, Punjab, Pakistan",
      phone: "+86 131 2213 3712",
      phoneHref: "tel:+8613122133712",
    },
  ];

  return (
    <footer className="bg-foreground text-background">
    
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
    
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
       <Image 
            src={logo} 
            alt="Orbis Scholar Logo" 
            width={500} 
            height={150} 
            className="h-14 w-auto object-contain" 
            priority
            quality={100} 
          />
        </Link>
            <p className="text-background/70 mb-6 max-w-sm">
              Your trusted partner for international education. We help students achieve their dreams of studying at top universities worldwide.
            </p>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Subscribe to Newsletter</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
                />
                <Button size="icon" className="bg-gradient-secondary shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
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
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-secondary mt-0.5" />
                <span className="text-background/70">
                  123 Education Street, Suite 100<br />
                  New York, NY 10001
                </span>
              </li>
              <li>
                <a href="tel:+1234567890" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                  <Phone className="h-5 w-5 text-secondary" />
                  +86 131 6640 9570

                </a>
              </li>
              <li>
                <a href="mailto:info@studyabroad.com" className="flex items-center gap-3 text-background/70 hover:text-background transition-colors">
                  <Mail className="h-5 w-5 text-secondary" />
                  info@orbicsglobal.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <section
        className="relative overflow-hidden border-y border-background/10 bg-primary/75 backdrop-blur-2xl backdrop-saturate-150"
        aria-labelledby="footer-offices-heading"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_82%_75%,rgba(255,255,255,0.08),transparent_25%)]" />
        <div className="relative container mx-auto px-4 py-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h4 id="footer-offices-heading" className="font-display text-lg font-semibold text-primary-foreground">
              Our Offices
            </h4>
            <Link
              href="/contact"
              className="flex items-center gap-1 text-sm font-medium text-primary-foreground/75 hover:text-primary-foreground transition-colors"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {offices.map((office) => (
              <article
                key={office.name}
                className="rounded-md border border-primary-foreground/10 bg-primary-foreground/[0.055] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md"
              >
                <h5 className="mb-1 flex items-center gap-2 text-sm font-semibold text-primary-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-primary-foreground/80" aria-hidden="true" />
                  {office.name}
                </h5>
                <p className="mb-1 pl-5.5 text-[11px] leading-4 text-primary-foreground/70">
                  {office.address}
                </p>
                <a
                  href={office.phoneHref}
                  className="flex items-center gap-2 pl-6 text-xs text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {office.phone}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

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