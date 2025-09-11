"use client";

import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: 1,
    title: "B2B Tech Firm – Legacy CRM Transformed with Salesforce",
    subtitle: "Complete digital transformation with 300% ROI increase",
    tag: "Sales Cloud",
    image: "/feature-1.jpg"
  },
  {
    id: 2,
    title: "NPO – Empowering Teams Through Tailored Salesforce Training",
    subtitle: "Custom training program for 500+ staff members",
    tag: "Training",
    image: "/feature-2.jpg"
  },
  {
    id: 3,
    title: "Healthcare Provider – Patient Care Automation Revolution",
    subtitle: "Streamlined patient management with 40% efficiency boost",
    tag: "Service Cloud",
    image: "/feature-3.jpg"
  },
  {
    id: 4,
    title: "Financial Services – Compliance & Security Enhancement",
    subtitle: "Enterprise-grade security with automated compliance",
    tag: "Security",
    image: "/feature-4.jpg"
  },
  {
    id: 5,
    title: "Manufacturing – Supply Chain Optimization Platform",
    subtitle: "End-to-end supply chain visibility and automation",
    tag: "Automation",
    image: "/feature-5.jpg"
  },
  {
    id: 6,
    title: "Retail Chain – Omnichannel Customer Experience",
    subtitle: "Seamless customer journey across all touchpoints",
    tag: "Experience Cloud",
    image: "/feature-6.jpg"
  },
  {
    id: 7,
    title: "Education – Student Success Platform Implementation",
    subtitle: "Comprehensive student lifecycle management system",
    tag: "Education Cloud",
    image: "/feature-7.jpg"
  },
  {
    id: 8,
    title: "Real Estate – Property Management Automation",
    subtitle: "Automated workflows reducing manual tasks by 60%",
    tag: "Automation",
    image: "/feature-8.jpg"
  },
  {
    id: 9,
    title: "Consulting Firm – Knowledge Management System",
    subtitle: "Centralized knowledge base with AI-powered insights",
    tag: "Analytics",
    image: "/feature-9.jpg"
  },
  {
    id: 10,
    title: "Startup – Rapid Growth Infrastructure Setup",
    subtitle: "Scalable foundation supporting 10x user growth",
    tag: "Scale",
    image: "/feature-10.jpg"
  }
];

export default function RecentProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const upperRowRef = useRef<HTMLDivElement>(null);
  const lowerRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !upperRowRef.current || !lowerRowRef.current) return;

    // Enhanced parallax effect for upper row (slides right to left with more movement)
    gsap.to(upperRowRef.current, {
      x: -800, // Increased movement distance
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          // Create continuous loop effect
          const progress = self.progress;
          const x = -800 * progress;
          
          // When cards reach the end, start over
          if (x <= -400) {
            gsap.set(upperRowRef.current, { x: 0 });
          }
        }
      }
    });

    // Enhanced parallax effect for lower row (slides left to right with more movement)
    gsap.to(lowerRowRef.current, {
      x: 800, // Increased movement distance
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          // Create continuous loop effect
          const progress = self.progress;
          const x = 800 * progress;
          
          // When cards reach the end, start over
          if (x >= 400) {
            gsap.set(lowerRowRef.current, { x: 0 });
          }
        }
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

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
    <section ref={containerRef} className="py-20 bg-background overflow-hidden">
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
            Recent Success Stories
          </h2>
          <p className="text-lg text-muted-foreground font-outfit max-w-3xl mx-auto">
            Discover how we&apos;ve transformed businesses across industries with 
            innovative Salesforce solutions that drive real results.
          </p>
        </motion.div>

        {/* Marquee Container */}
        <div className="relative mb-16">
          {/* Upper Row - Slides Right to Left */}
          <motion.div
            ref={upperRowRef}
            className="flex gap-6 mb-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Duplicate cards for seamless loop */}
            {[...projects.slice(0, 5), ...projects.slice(0, 5)].map((project, index) => (
              <motion.div
                key={`${project.id}-${index}`}
                variants={itemVariants}
                className="flex-shrink-0 w-80"
              >
                <div className="bg-background border border-border rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-500 hover:scale-105 h-80">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 h-32 flex flex-col">
                    <h3 className="text-lg font-semibold text-primary font-space-grotesk mb-2 group-hover:text-primary/80 transition-colors duration-300 line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground font-outfit text-sm line-clamp-2 flex-1">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Lower Row - Slides Left to Right */}
          <motion.div
            ref={lowerRowRef}
            className="flex gap-6 justify-end"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Duplicate cards for seamless loop */}
            {[...projects.slice(5, 10), ...projects.slice(5, 10)].map((project, index) => (
              <motion.div
                key={`${project.id}-${index}`}
                variants={itemVariants}
                className="flex-shrink-0 w-80"
              >
                <div className="bg-background border border-border rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-500 hover:scale-105 h-80">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 h-32 flex flex-col">
                    <h3 className="text-lg font-semibold text-primary font-space-grotesk mb-2 group-hover:text-primary/80 transition-colors duration-300 line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground font-outfit text-sm line-clamp-2 flex-1">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg text-muted-foreground font-outfit mb-6">
            Ready to start your transformation journey?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 font-outfit">
              View All Projects
            </button>
            <button className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 font-outfit">
              Get Started Today
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
