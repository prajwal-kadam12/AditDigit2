import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { MessageSquare, Zap, Target, TrendingUp, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function SMSMarketing() {
  const benefits = [
    "98% open rate within minutes",
    "Direct reach to mobile devices",
    "Instant customer communication",
    "High engagement and response rates",
    "Perfect for time-sensitive offers",
    "Cost-effective marketing channel",
  ];

  const features = [
    {
      icon: MessageSquare,
      title: "SMS Campaigns",
      description: "Targeted SMS campaigns to promote offers, updates, and important announcements.",
    },
    {
      icon: Zap,
      title: "Instant Delivery",
      description: "Messages delivered instantly to reach customers at the perfect moment.",
    },
    {
      icon: Target,
      title: "Segmentation",
      description: "Precise audience targeting based on behavior, preferences, and demographics.",
    },
    {
      icon: TrendingUp,
      title: "Analytics",
      description: "Detailed reporting on delivery rates, engagement, and conversion metrics.",
    },
  ];

  return (
    <div>
      <Hero
        title="SMS Marketing"
        subtitle="Reach customers instantly with high-impact SMS campaigns that drive immediate action and results."
        ctaText="Start SMS Marketing"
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-sms-heading">
                The Power of SMS Marketing
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                SMS marketing boasts a 98% open rate, making it one of the most effective channels for reaching customers. Our strategic SMS campaigns help you connect with your audience instantly and drive immediate action.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From flash sales to appointment reminders, SMS marketing delivers your message directly to customers' hands.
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
              SMS Marketing Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Everything you need for successful SMS campaigns.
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

      <section className="py-24 bg-gradient-to-br from-orange via-chart-3 to-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Launch Your SMS Campaign
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Connect with customers instantly and drive immediate results.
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
