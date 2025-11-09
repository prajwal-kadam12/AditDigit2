import Hero from "@/components/Hero";
import { Card } from "@/components/ui/card";
import { MousePointerClick, Target, TrendingUp, BarChart, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function PPC() {
  const benefits = [
    "Immediate visibility in search results",
    "Highly targeted audience reach",
    "Complete budget control and flexibility",
    "Measurable ROI and performance tracking",
    "Quick results and faster conversions",
    "Perfect for seasonal campaigns and promotions",
  ];

  const features = [
    {
      icon: MousePointerClick,
      title: "Google Ads Management",
      description: "Expert management of search, display, and shopping campaigns to maximize your ROI.",
    },
    {
      icon: Target,
      title: "Advanced Targeting",
      description: "Precise audience targeting based on demographics, interests, behavior, and intent.",
    },
    {
      icon: TrendingUp,
      title: "Bid Optimization",
      description: "Strategic bidding strategies to get the best results at the lowest cost per acquisition.",
    },
    {
      icon: BarChart,
      title: "Conversion Tracking",
      description: "Comprehensive tracking and analytics to measure campaign performance and optimize results.",
    },
  ];

  return (
    <div>
      <Hero
        title="PPC / Google Ads"
        subtitle="Drive immediate results and maximize ROI with expertly managed pay-per-click advertising campaigns."
        ctaText="Get Free Consultation"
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-ppc-heading">
                What is PPC Advertising?
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Pay-Per-Click (PPC) advertising allows you to display ads to potential customers and only pay when they click. Our certified Google Ads experts create and manage campaigns that deliver qualified traffic and conversions at the best possible cost.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From keyword research to ad creation and bid management, we handle every aspect of your PPC campaigns to ensure maximum performance.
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
              Our PPC Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive PPC management to drive qualified traffic and conversions.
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

      <section className="py-24 bg-gradient-to-br from-chart-3 via-primary to-orange text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Maximize Your Ad ROI
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Let our PPC experts help you create campaigns that deliver results.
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
