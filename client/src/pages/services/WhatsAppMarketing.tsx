import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { MessageCircle, Users, Zap, TrendingUp, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppMarketing() {
  const benefits = [
    "2 billion+ active users worldwide",
    "High engagement and response rates",
    "Rich media messaging capabilities",
    "Automated responses and chatbots",
    "Direct customer communication",
    "Cost-effective marketing solution",
  ];

  const features = [
    {
      icon: MessageCircle,
      title: "Business Messaging",
      description: "Professional WhatsApp Business account setup and strategic messaging campaigns.",
    },
    {
      icon: Users,
      title: "Customer Engagement",
      description: "Build relationships through personalized conversations and timely responses.",
    },
    {
      icon: Zap,
      title: "Automation",
      description: "Smart chatbots and automated responses for 24/7 customer support.",
    },
    {
      icon: TrendingUp,
      title: "Performance Tracking",
      description: "Comprehensive analytics to measure engagement and optimize campaigns.",
    },
  ];

  return (
    <div>
      <Hero
        title="WhatsApp Marketing"
        subtitle="Connect with customers on their favorite messaging platform and drive engagement with strategic WhatsApp marketing."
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-whatsapp-heading">
                WhatsApp for Business Growth
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With over 2 billion active users, WhatsApp offers an unparalleled opportunity to connect with customers. Our WhatsApp marketing strategies help you leverage this powerful platform to drive engagement, support customers, and boost sales.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From automated chatbots to rich media campaigns, we help you maximize WhatsApp's potential for your business.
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
              WhatsApp Marketing Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Complete WhatsApp solutions for modern businesses.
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

      <section className="py-24 bg-gradient-to-br from-chart-3 via-orange to-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Start WhatsApp Marketing
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Engage customers on WhatsApp and grow your business.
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
