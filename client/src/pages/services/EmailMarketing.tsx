import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Mail, Users, TrendingUp, Target, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function EmailMarketing() {
  const benefits = [
    "Direct communication with your audience",
    "Higher conversion rates than social media",
    "Personalized messaging at scale",
    "Automated customer nurturing",
    "Excellent ROI (avg. $42 per $1 spent)",
    "Detailed performance analytics",
  ];

  const features = [
    {
      icon: Mail,
      title: "Campaign Design",
      description: "Beautiful, responsive email templates that engage subscribers and drive conversions.",
    },
    {
      icon: Users,
      title: "List Segmentation",
      description: "Strategic audience segmentation for personalized messaging and better results.",
    },
    {
      icon: TrendingUp,
      title: "Automation",
      description: "Smart automation workflows to nurture leads and retain customers on autopilot.",
    },
    {
      icon: Target,
      title: "A/B Testing",
      description: "Continuous testing and optimization to improve open rates and conversions.",
    },
  ];

  return (
    <div>
      <Hero
        title="Email Marketing"
        subtitle="Build lasting relationships and drive revenue with personalized email campaigns that convert."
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-email-heading">
                Email Marketing That Works
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Email marketing remains one of the most effective digital marketing channels, delivering an average ROI of $42 for every $1 spent. Our strategic approach helps you build lasting relationships with customers and drive consistent revenue.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From welcome sequences to abandoned cart recovery, we create automated campaigns that nurture leads and retain customers.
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
              Our Email Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Everything you need to succeed with email marketing.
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

      <section className="py-24 bg-gradient-to-br from-primary via-orange to-chart-3 text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Start Email Marketing Today
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Let's create email campaigns that nurture leads and drive revenue.
          </p>
          <a href="/contact">
            <button className="px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-semibold text-lg hover-elevate active-elevate-2 transition-all" data-testid="button-cta">
              Get Started
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
