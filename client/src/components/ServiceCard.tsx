import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  link: string;
  delay?: number;
  iconColor?: string;
  iconBgColor?: string;
}

export default function ServiceCard({ 
  icon: Icon, 
  title, 
  description, 
  link, 
  delay = 0,
  iconColor = "text-primary",
  iconBgColor = "bg-primary/10"
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="group relative p-8 h-full hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl hover:border-primary/30 border-2 overflow-hidden" data-testid={`card-service-${title.toLowerCase().replace(/\s/g, '-')}`}>
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.5 }}
        />
        
        <motion.div 
          className="absolute inset-0 bg-gradient-to-tr from-secondary/10 via-transparent to-primary/10 opacity-0 group-hover:opacity-100"
          transition={{ duration: 0.7, delay: 0.1 }}
        />
        
        <motion.div 
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,rgba(74,222,128,0.08),transparent_50%)] opacity-0 group-hover:opacity-100"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div 
          className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.08),transparent_50%)] opacity-0 group-hover:opacity-100"
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        </div>
        
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-secondary/40 rounded-full opacity-0 group-hover:opacity-100"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeOut",
            }}
          />
        ))}
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-6">
            <motion.div
              className={`inline-flex p-4 rounded-xl ${iconBgColor} ${iconColor} transition-all duration-300 shadow-lg`}
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <Icon className="h-8 w-8" />
            </motion.div>
          </div>
          
          <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary transition-colors" data-testid={`text-service-title-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {title}
          </h3>
          
          <p className="text-muted-foreground mb-6 flex-grow leading-relaxed" data-testid={`text-service-description-${title.toLowerCase().replace(/\s/g, '-')}`}>
            {description}
          </p>
          
          <Link href={link} data-testid={`link-learn-more-${title.toLowerCase().replace(/\s/g, '-')}`}>
            <Button 
              className="group/btn font-semibold px-5 py-2 hover:shadow-md transition-all duration-300" 
              data-testid={`button-learn-more-${title.toLowerCase().replace(/\s/g, '-')}`}
            >
              Learn More
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}
