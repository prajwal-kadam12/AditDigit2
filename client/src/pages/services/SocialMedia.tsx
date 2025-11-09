import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Share2, Users, TrendingUp, BarChart, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function SocialMedia() {
  const benefits = [
    "Increased brand awareness and visibility",
    "Higher engagement with your target audience",
    "Improved customer loyalty and retention",
    "More website traffic and conversions",
    "Better understanding of customer preferences",
    "Cost-effective marketing with measurable ROI",
  ];

  const features = [
    {
      icon: Share2,
      title: "Content Strategy",
      description: "Data-driven content planning and creation that resonates with your audience and drives engagement.",
    },
    {
      icon: Users,
      title: "Community Management",
      description: "Active engagement with your audience, responding to comments, and building meaningful relationships.",
    },
    {
      icon: TrendingUp,
      title: "Social Advertising",
      description: "Targeted paid campaigns across platforms to reach your ideal customers and maximize ROI.",
    },
    {
      icon: BarChart,
      title: "Analytics & Reporting",
      description: "Comprehensive performance tracking and insights to optimize your social media strategy.",
    },
  ];

  return (
    <div>
      <Hero
        title="Social Media Marketing"
        subtitle="Build a powerful social presence and engage your audience across all major platforms."
        ctaText="Get Started"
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-social-media-heading">
                Social Media Excellence
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Social media marketing is essential for building brand awareness, engaging customers, and driving business growth. Our strategic approach helps you create meaningful connections with your audience across Facebook, Instagram, LinkedIn, Twitter, and more.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We create compelling content, manage your communities, and run targeted campaigns that deliver measurable results.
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
              What We Offer
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive social media solutions to grow your brand presence and engage your audience.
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

      <section className="py-24 bg-gradient-to-br from-orange via-primary to-chart-3 text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Grow Your Social Presence
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Let's create a social media strategy that drives real results for your business.
          </p>
          <a href="/contact">
            <button className="px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-semibold text-lg hover-elevate active-elevate-2 transition-all" data-testid="button-cta">
              Start Your Campaign
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
