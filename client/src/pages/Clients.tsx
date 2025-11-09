import Hero from "@/components/Hero";
import ClientCarousel from "@/components/ClientCarousel";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { TrendingUp, Users, Award, Target } from "lucide-react";

export default function Clients() {
  const caseStudies = [
    {
      client: "TechCorp Inc",
      industry: "Technology",
      challenge: "Low organic traffic and poor search rankings",
      solution: "Comprehensive SEO strategy with technical optimization and content marketing",
      results: [
        "300% increase in organic traffic",
        "First page rankings for 50+ keywords",
        "5x improvement in lead generation",
      ],
      metrics: {
        traffic: "+300%",
        rankings: "50+",
        leads: "5x",
      },
    },
    {
      client: "InnovateLabs",
      industry: "Healthcare",
      challenge: "Limited brand awareness and social media presence",
      solution: "Multi-platform social media campaign with influencer partnerships",
      results: [
        "200% growth in social following",
        "15% engagement rate achieved",
        "25% increase in brand mentions",
      ],
      metrics: {
        followers: "+200%",
        engagement: "15%",
        mentions: "+25%",
      },
    },
    {
      client: "StartupXYZ",
      industry: "E-commerce",
      challenge: "High customer acquisition cost with low ROI",
      solution: "Strategic PPC campaigns with advanced targeting and optimization",
      results: [
        "250% ROI on ad spend",
        "40% reduction in CPA",
        "3x increase in conversions",
      ],
      metrics: {
        roi: "250%",
        cpa: "-40%",
        conversions: "3x",
      },
    },
  ];

  return (
    <div>
      <Hero
        title="Our Clients"
        subtitle="Trusted by leading brands worldwide to deliver exceptional digital marketing results and drive sustainable growth."
        showCta={false}
        variant="minimal"
      />

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-clients-heading">
              Brands That Trust Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join hundreds of successful businesses that have transformed their digital presence with ADITS Digital.
            </p>
          </div>

          <ClientCarousel />

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "500+", label: "Happy Clients" },
              { icon: TrendingUp, value: "1200+", label: "Projects Completed" },
              { icon: Award, value: "15+", label: "Industry Awards" },
              { icon: Target, value: "98%", label: "Success Rate" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-4 bg-primary/10 rounded-xl text-primary mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2" data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, '-')}`}>{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-case-studies-heading">
              Success Stories
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Real results from real clients. See how we've helped businesses achieve their digital marketing goals.
            </p>
          </div>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.client}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 lg:p-12 hover-elevate active-elevate-2 transition-all duration-300" data-testid={`card-case-study-${study.client.toLowerCase().replace(/\s/g, '-')}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-4 mb-6">
                        <h3 className="text-2xl lg:text-3xl font-bold">{study.client}</h3>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {study.industry}
                        </span>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-lg mb-2">Challenge</h4>
                          <p className="text-muted-foreground">{study.challenge}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-lg mb-2">Solution</h4>
                          <p className="text-muted-foreground">{study.solution}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-lg mb-2">Results</h4>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {study.results.map((result, i) => (
                              <li key={i}>{result}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex lg:flex-col justify-around lg:justify-center gap-6">
                      {Object.entries(study.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-3xl lg:text-4xl font-bold text-primary mb-1" data-testid={`metric-${study.client.toLowerCase().replace(/\s/g, '-')}-${key}`}>{value}</div>
                          <div className="text-sm text-muted-foreground capitalize">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
