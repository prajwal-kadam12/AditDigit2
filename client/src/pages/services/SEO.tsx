import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Search, TrendingUp, Target, BarChart, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function SEO() {
  const benefits = [
    "Increased organic traffic and visibility",
    "Higher search engine rankings",
    "Better user experience and site performance",
    "Long-term sustainable growth",
    "Improved brand credibility and trust",
    "Higher conversion rates and ROI",
  ];

  const features = [
    {
      icon: Search,
      title: "Keyword Research",
      description: "In-depth analysis to identify high-value keywords that drive qualified traffic to your website.",
    },
    {
      icon: TrendingUp,
      title: "Technical SEO",
      description: "Comprehensive technical optimization including site speed, mobile-friendliness, and crawlability.",
    },
    {
      icon: Target,
      title: "On-Page Optimization",
      description: "Strategic optimization of content, meta tags, headers, and internal linking structure.",
    },
    {
      icon: BarChart,
      title: "Link Building",
      description: "High-quality backlink acquisition from authoritative websites in your industry.",
    },
  ];

  return (
    <div>
      <Hero
        title="SEO Services"
        subtitle="Dominate search results and drive sustainable organic growth with our comprehensive SEO strategies."
        ctaText="Get Free SEO Audit"
        ctaLink="/contact"
      />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-seo-what-heading">
                What is SEO?
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Search Engine Optimization (SEO) is the practice of optimizing your website to rank higher in search engine results pages (SERPs). Our data-driven SEO strategies help businesses increase visibility, attract qualified traffic, and achieve sustainable growth.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We combine technical expertise, content optimization, and strategic link building to improve your search rankings and drive meaningful results for your business.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8">
                <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-features-heading">
              Our SEO Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive SEO solutions designed to improve your rankings and drive organic growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s/g, '-')}`}>
                  <div className="inline-flex p-4 bg-primary/10 rounded-xl text-primary mb-6">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary via-primary/90 to-chart-3 text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Boost Your Rankings?
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Get a free SEO audit and discover opportunities to improve your search visibility.
          </p>
          <a href="/contact">
            <button className="px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-semibold text-lg hover-elevate active-elevate-2 transition-all" data-testid="button-cta">
              Get Your Free Audit
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
