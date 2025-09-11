"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import useTransition from "@/hooks/use-transition";

export default function AboutSection() {
  const { handleClick } = useTransition();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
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
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary font-space-grotesk leading-tight">
              Transforming Business Through Intelligent Salesforce Solutions
            </h2>
            <p className="text-lg text-muted-foreground font-outfit leading-relaxed">
              We&apos;re not just consultants—we&apos;re your strategic partners
              in digital transformation. With deep expertise in Salesforce
              ecosystems, we craft tailored solutions that streamline
              operations, boost productivity, and drive measurable business
              growth.
            </p>
            <div className="pt-4">
              <Link
                href="/about-us"
                onClick={(e) => handleClick(e, "/about-us")}
                className="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 font-outfit"
              >
                Learn More About Us
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Images */}
          <motion.div variants={itemVariants} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className="relative h-64 rounded-2xl overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/about-us-1.jpg"
                  alt="Team collaboration"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </motion.div>
              <motion.div
                className="relative h-64 rounded-2xl overflow-hidden mt-8"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/about-us-2.jpg"
                  alt="Business strategy"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </motion.div>
            </div>

            {/* Floating stats card */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-background border border-border rounded-xl p-4 shadow-lg backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary font-space-grotesk">
                  500+
                </div>
                <div className="text-sm text-muted-foreground font-outfit">
                  Projects Delivered
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
