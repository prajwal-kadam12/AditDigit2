import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { Search, Share2, MousePointerClick, Mail, MessageSquare, MessageCircle, Palette, MapPin } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Search,
      title: "SEO Services",
      description: "Comprehensive search engine optimization to improve your rankings, increase organic traffic, and dominate search results in your industry.",
      link: "/services/seo",
      iconColor: "text-emerald-500",
      iconBgColor: "bg-emerald-500/10",
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Strategic social media campaigns across all major platforms to build brand awareness, engage audiences, and drive conversions.",
      link: "/services/social-media",
      iconColor: "text-blue-500",
      iconBgColor: "bg-blue-500/10",
    },
    {
      icon: MousePointerClick,
      title: "PPC / Google Ads",
      description: "Data-driven paid advertising campaigns that maximize ROI through targeted ads, strategic bidding, and continuous optimization.",
      link: "/services/ppc",
      iconColor: "text-orange-500",
      iconBgColor: "bg-orange-500/10",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Personalized email campaigns that nurture leads, retain customers, and drive revenue through strategic automation and segmentation.",
      link: "/services/email-marketing",
      iconColor: "text-red-500",
      iconBgColor: "bg-red-500/10",
    },
    {
      icon: MessageSquare,
      title: "SMS Marketing",
      description: "Direct mobile messaging campaigns that reach customers instantly with time-sensitive offers and important updates.",
      link: "/services/sms-marketing",
      iconColor: "text-purple-500",
      iconBgColor: "bg-purple-500/10",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Marketing",
      description: "Engage customers on WhatsApp with personalized messages, automated responses, and rich media content for higher engagement.",
      link: "/services/whatsapp-marketing",
      iconColor: "text-green-500",
      iconBgColor: "bg-green-500/10",
    },
    {
      icon: Palette,
      title: "Branding Services",
      description: "Complete branding solutions including logo design, brand identity, messaging, and visual guidelines to establish your unique market presence.",
      link: "/services/branding",
      iconColor: "text-pink-500",
      iconBgColor: "bg-pink-500/10",
    },
    {
      icon: MapPin,
      title: "GMB Phone Fix",
      description: "Expert solutions to fix Google My Business phone number verification issues and get your business listing approved quickly.",
      link: "/services/gmb-phone-fix",
      iconColor: "text-rose-500",
      iconBgColor: "bg-rose-500/10",
    },
  ];

  return (
    <div>
      <Hero
        title="Our Digital Marketing Services"
        subtitle="Comprehensive solutions designed to accelerate your growth, boost your online presence, and deliver measurable results."
        ctaText="Get Started"
        ctaLink="/contact"
        variant="services"
      />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-services-heading">
              What We Offer
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From SEO to social media, we provide end-to-end digital marketing services tailored to your unique business needs and goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                link={service.link}
                delay={index * 0.1}
                iconColor={service.iconColor}
                iconBgColor={service.iconBgColor}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-process-heading">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              We follow a proven methodology to ensure your success at every step.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Discovery", description: "Understanding your business, goals, and target audience" },
                { step: "02", title: "Strategy", description: "Developing a customized digital marketing roadmap" },
                { step: "03", title: "Execution", description: "Implementing campaigns with precision and excellence" },
                { step: "04", title: "Optimization", description: "Continuous monitoring and improvement for maximum ROI" },
              ].map((item, index) => (
                <div key={item.step} className="text-center" data-testid={`process-step-${item.step}`}>
                  <div className="text-5xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
