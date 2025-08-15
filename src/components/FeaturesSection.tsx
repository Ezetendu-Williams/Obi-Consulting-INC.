"use client";

import { motion } from "framer-motion";
import { 
  Award, 
  Cloud, 
  Users, 
  Zap, 
  Headphones, 
  TrendingUp, 
  Shield, 
  Clock 
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "100% Salesforce Certified Consultants",
    description: "Our team holds comprehensive Salesforce certifications, ensuring expert-level knowledge across all platforms and solutions."
  },
  {
    icon: Cloud,
    title: "Multi-Cloud Expertise Across Industries",
    description: "From Sales Cloud to Service Cloud, we deliver tailored solutions that adapt to your industry's unique challenges."
  },
  {
    icon: Zap,
    title: "Proven Success in Implementation, Automation & Training",
    description: "Streamlined implementations, intelligent automation workflows, and comprehensive training programs that drive adoption."
  },
  {
    icon: Users,
    title: "Personalized, Scalable Business Solutions",
    description: "Custom-built solutions that grow with your business, from startup to enterprise scale."
  },
  {
    icon: Headphones,
    title: "Dedicated Post-Implementation Support & Optimization",
    description: "Ongoing support and continuous optimization to ensure your Salesforce investment delivers maximum ROI."
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Performance Analytics & Insights",
    description: "Advanced analytics and reporting that transform your data into actionable business intelligence."
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security & Compliance",
    description: "Robust security measures and compliance frameworks to protect your data and meet industry standards."
  },
  {
    icon: Clock,
    title: "24/7 Rapid Response & Emergency Support",
    description: "Round-the-clock support team ready to resolve critical issues and minimize downtime."
  }
];

export default function FeaturesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

     return (
     <section className="py-20 bg-muted/20 dark:bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-primary font-space-grotesk mb-6">
            Why Choose Obi Consulting?
          </h2>
          <p className="text-lg text-muted-foreground font-outfit max-w-3xl mx-auto">
            We combine deep technical expertise with strategic business acumen to deliver 
            Salesforce solutions that transform how you work, collaborate, and grow.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
                             <div className="bg-background border border-border rounded-xl p-6 h-full transition-all duration-300 hover:shadow-lg hover:border-primary/20 group-hover:scale-105">
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-primary font-space-grotesk mb-3 group-hover:text-primary/80 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground font-outfit text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
