import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { Palette, Sparkles, Target, TrendingUp, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Branding() {
  const benefits = [
    "Unique and memorable brand identity",
    "Increased brand recognition and recall",
    "Competitive market differentiation",
    "Consistent visual communication",
    "Enhanced customer trust and loyalty",
    "Long-term business value creation",
  ];

  const features = [
    {
      icon: Palette,
      title: "Logo & Identity Design",
      description: "Distinctive logo design and complete brand identity system that represents your business.",
    },
    {
      icon: Sparkles,
      title: "Brand Strategy",
      description: "Comprehensive brand positioning, messaging, and strategy to connect with your audience.",
    },
    {
      icon: Target,
      title: "Visual Guidelines",
      description: "Detailed brand guidelines ensuring consistency across all marketing materials.",
    },
    {
      icon: TrendingUp,
      title: "Brand Development",
      description: "Ongoing brand evolution and management to maintain relevance and impact.",
    },
  ];

  return (
    <div>
      <Hero
        title="Branding Services"
        subtitle="Create a powerful brand identity that resonates with your audience and sets you apart from competitors."
        ctaText="Build Your Brand"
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-branding-heading">
                Build a Memorable Brand
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Your brand is more than just a logo—it's the complete experience customers have with your business. We create comprehensive brand identities that tell your story, connect with your audience, and drive business growth.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From logo design to brand guidelines, we ensure every touchpoint reflects your unique value and resonates with your target market.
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
              Branding Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Complete branding services to establish and grow your market presence.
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

      <section className="py-24 bg-gradient-to-br from-primary via-chart-3 to-orange text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Create Your Brand Identity
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Let's build a brand that stands out and drives business success.
          </p>
          <a href="/contact">
            <button className="px-8 py-4 bg-secondary text-secondary-foreground rounded-md font-semibold text-lg hover-elevate active-elevate-2 transition-all" data-testid="button-cta">
              Start Your Brand Journey
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
