import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import logoUrl from "@assets/Adits Digital Services Logo_1760635708215.avif";

export default function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  const services = [
    { href: "/services/seo", label: "SEO Services" },
    { href: "/services/social-media", label: "Social Media Marketing" },
    { href: "/services/ppc", label: "PPC / Google Ads" },
    { href: "/services/email-marketing", label: "Email Marketing" },
  ];

  const legal = [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ];

  return (
    <footer className="bg-gradient-to-br from-foreground to-foreground/90 text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <img src={logoUrl} alt="ADITS Digital" className="h-16 w-auto brightness-0 invert" />
            <p className="text-background/80 text-sm leading-relaxed">
              Transform your digital presence with expert marketing solutions. We help businesses grow through innovative SEO, social media, and branding strategies.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 p-2 rounded-md bg-background/10" data-testid="link-facebook" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 p-2 rounded-md bg-background/10" data-testid="link-twitter" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 p-2 rounded-md bg-background/10" data-testid="link-instagram" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 p-2 rounded-md bg-background/10" data-testid="link-linkedin" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-background/80 hover:text-background transition-colors hover-elevate active-elevate-2 inline-block p-1 rounded" data-testid={`footer-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-background/80 hover:text-background transition-colors hover-elevate active-elevate-2 inline-block p-1 rounded" data-testid={`footer-service-${link.label.toLowerCase().replace(/\s/g, '-')}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-background/80" />
                <span className="text-background/80 text-sm" data-testid="text-address">123 Business Avenue, Suite 100, New York, NY 10001</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0 text-background/80" />
                <a href="tel:+1234567890" className="text-background/80 hover:text-background transition-colors text-sm" data-testid="link-phone">+1 (234) 567-8900</a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0 text-background/80" />
                <a href="mailto:info@aditsdigital.com" className="text-background/80 hover:text-background transition-colors text-sm" data-testid="link-email">info@aditsdigital.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-background/70 text-sm" data-testid="text-copyright">
              © {new Date().getFullYear()} ADITS Digital. All rights reserved.
            </p>
            <div className="flex space-x-6">
              {legal.map((link) => (
                <Link key={link.href} href={link.href} className="text-background/70 hover:text-background text-sm transition-colors" data-testid={`footer-legal-${link.label.toLowerCase().replace(/\s/g, '-')}`}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
