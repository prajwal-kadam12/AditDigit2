import Hero from "@/components/Hero";
import StatCounter from "@/components/StatCounter";
import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower businesses with innovative digital marketing strategies that drive measurable growth and create lasting impact in the digital world.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "To be the most trusted digital marketing partner for businesses worldwide, setting industry standards for excellence and innovation.",
    },
    {
      icon: Award,
      title: "Our Values",
      description: "Integrity, innovation, results-driven approach, and client success are at the core of everything we do at ADITS Digital.",
    },
    {
      icon: Users,
      title: "Our Team",
      description: "A diverse team of digital marketing experts, strategists, and creatives passionate about helping businesses succeed online.",
    },
  ];

  return (
    <div>
      <Hero
        title="About ADITS Digital"
        subtitle="Your trusted partner in digital transformation, helping businesses thrive in the ever-evolving digital landscape."
        showCta={false}
        variant="about"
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" data-testid="text-who-we-are">
                Who We Are
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                ADITS Digital is a full-service digital marketing agency dedicated to helping businesses achieve extraordinary results online. With over a decade of experience, we've helped hundreds of companies transform their digital presence and achieve sustainable growth.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team of certified experts specializes in SEO, social media marketing, PPC advertising, email marketing, and branding. We combine data-driven strategies with creative excellence to deliver campaigns that not only look great but drive real business results.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-8"
            >
              <StatCounter end={10} suffix="+" label="Years of Excellence" />
              <StatCounter end={50} suffix="+" label="Team Members" />
              <StatCounter end={500} suffix="+" label="Satisfied Clients" />
              <StatCounter end={15} suffix="+" label="Industry Awards" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-values-heading">
              Our Foundation
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Built on strong principles and driven by a passion for excellence, we're committed to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full text-center hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-value-${value.title.toLowerCase().replace(/\s/g, '-')}`}>
                  <div className="inline-flex p-4 bg-primary/10 rounded-xl text-primary mb-6">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-why-choose-heading">
              Why Choose Us?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We deliver results that matter through proven strategies and unwavering commitment to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-primary mb-4" data-testid="text-expertise">10+</div>
              <h3 className="text-xl font-semibold mb-3">Years of Expertise</h3>
              <p className="text-muted-foreground">
                Over a decade of experience delivering exceptional digital marketing results.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-primary mb-4" data-testid="text-certified">100%</div>
              <h3 className="text-xl font-semibold mb-3">Certified Experts</h3>
              <p className="text-muted-foreground">
                Team of Google, Facebook, and HubSpot certified professionals.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-primary mb-4" data-testid="text-satisfaction">98%</div>
              <h3 className="text-xl font-semibold mb-3">Client Satisfaction</h3>
              <p className="text-muted-foreground">
                Consistently high satisfaction rates from our valued clients.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-primary via-primary/90 to-chart-3 text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-cta-heading">
            Let's Grow Together
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90 leading-relaxed">
            Partner with ADITS Digital and experience the difference that expertise and dedication can make.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="font-semibold text-base" data-testid="button-start-journey">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
