"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import useTransition from "@/hooks/use-transition";
import Image from "next/image";
import { FaRegClock } from "react-icons/fa";

export default function Hero() {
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video (Desktop) */}
      <div className="hidden md:block absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/staff-smiling-in-the-office-2.mp4" type="video/mp4" />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Background Image (Mobile) */}
      <div className="md:hidden absolute inset-0 w-full h-full">
        <Image
          src="/industrial-designer.jpg"
          alt="Industrial Designer"
          className="w-full h-full object-cover"
          width={20}
          height={20}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col items-center justify-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 font-space-grotesk leading-tight"
          variants={itemVariants}
        >
          Welcome to <span className="text-primary">Obi Consulting Inc.</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl lg:text-2xl mb-8 text-gray-200 font-space-grotesk max-w-3xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Transforming businesses through seamless Salesforce integration. We
          bridge the gap between technology and success, delivering innovative
          solutions that drive growth and efficiency.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex items-center gap-4 mx-auto font-space-grotesk"
        >
          <FaRegClock />
          <span>Mon-Fri: 9AM - 6PM (EST)</span>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Link
            href="/appointments"
            onClick={(e) => handleClick(e, "/appointments")}
            className="inline-flex items-center px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl font-space-grotesk mt-3"
          >
            Book an Appointment
            <svg
              className="ml-2 w-5 h-5"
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
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
