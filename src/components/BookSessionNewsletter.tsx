"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Mail, Calendar, CheckCircle } from "lucide-react";
import useTransition from "@/hooks/use-transition";

export default function BookSessionNewsletter() {
  const [activeTab, setActiveTab] = useState<"appointment" | "newsletter">(
    "appointment"
  );
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { handleClick } = useTransition();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setShowModal(true);
      setEmail("");
      // Auto-close modal after 3 seconds
      setTimeout(() => setShowModal(false), 3000);
    }
  };

  const tabVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="bg-muted/50 rounded-full p-1 backdrop-blur-sm">
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab("appointment")}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === "appointment"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-white hover:text-foreground"
                }`}
              >
                <Calendar className="w-4 h-4 hidden sm:block" />
                <span>Book an Appointment</span>
              </button>
              <button
                onClick={() => setActiveTab("newsletter")}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  activeTab === "newsletter"
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-white hover:text-foreground"
                }`}
              >
                <Mail className="w-4 h-4 hidden sm:block" />
                <span>Subscribe to Newsletter</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="relative">
          <motion.div
            className="bg-primary rounded-[2rem] rounded-br-none p-8 md:p-12 relative overflow-hidden"
            style={{ minHeight: "40vh" }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-32 h-32 border-2 border-white/20 rounded-full -translate-x-16 -translate-y-16"></div>
              <div className="absolute top-1/4 right-0 w-24 h-24 border-2 border-white/20 rounded-full translate-x-12"></div>
              <div className="absolute bottom-0 left-1/3 w-20 h-20 border-2 border-white/20 rounded-full translate-y-10"></div>
              <div className="absolute top-1/2 left-1/2 w-16 h-16 border-2 border-white/20 rounded-full -translate-x-8 -translate-y-8"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              {/* Left Side - Content */}
              <AnimatePresence mode="wait">
                {activeTab === "appointment" ? (
                  <motion.div
                    key="appointment"
                    variants={tabVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.4 }}
                    className="text-white"
                  >
                    <h2 className="text-4xl lg:text-5xl font-bold font-space-grotesk mb-6 leading-tight">
                      Get a Salesforce Consultation Today!
                    </h2>
                    <p className="text-lg text-white/90 font-outfit mb-8 leading-relaxed">
                      Ready to transform your CRM experience? Schedule an
                      appointment with our Salesforce experts today.
                    </p>
                    <Link
                      href="/appointments"
                      onClick={(e) => handleClick(e, "/appointments")}
                      className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl font-outfit"
                    >
                      Book Your Session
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
                ) : (
                  <motion.div
                    key="newsletter"
                    variants={tabVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ duration: 0.4 }}
                    className="text-white"
                  >
                    <h2 className="text-4xl lg:text-5xl font-bold font-space-grotesk mb-6 leading-tight">
                      Stay Ahead with Weekly Salesforce Insights
                    </h2>
                    <p className="text-lg text-white/90 font-outfit mb-8 leading-relaxed">
                      Get exclusive tips, industry trends, and expert strategies
                      delivered straight to your inbox every week.
                    </p>
                    <form
                      onSubmit={handleNewsletterSubmit}
                      className="space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row gap-4">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address"
                          className="flex-1 px-4 py-3 rounded-lg border-2 border-white text-white font-outfit placeholder:text-primary/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                          required
                        />
                        <button
                          type="submit"
                          className="px-8 py-3 bg-white text-primary font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl font-outfit whitespace-nowrap"
                        >
                          Subscribe
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Right Side - Image */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative h-80 lg:h-96 -mt-8">
                  <Image
                    src={
                      activeTab === "appointment"
                        ? "/appointment-newsletter-1.jpg"
                        : "/appointment-newsletter-2.jpg"
                    }
                    alt={
                      activeTab === "appointment"
                        ? "Salesforce consultation"
                        : "Newsletter subscription"
                    }
                    fill
                    className="object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-background border border-border rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-primary font-space-grotesk mb-4">
                🎉 Congratulations!
              </h3>
              <p className="text-muted-foreground font-outfit leading-relaxed">
                You&apos;ve successfully subscribed to our newsletter. Get ready
                for weekly insights straight to your inbox!
              </p>
              <button
                onClick={() => setShowModal(false)}
                className="mt-6 px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg transition-all duration-300 hover:bg-primary/90 font-outfit"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
