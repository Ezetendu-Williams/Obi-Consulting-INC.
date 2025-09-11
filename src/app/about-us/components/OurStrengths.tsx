"use client";

import { motion } from "framer-motion";
const strengths = [
  {
    title: "100% Certified Experts",
    description:
      "Every team member holds current Salesforce certifications, ensuring top-tier expertise",
    icon: "🎯",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Multi-Cloud Mastery",
    description:
      "Deep expertise across Sales, Service, Marketing, and Commerce Clouds",
    icon: "☁️",
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Proven Implementation Success",
    description:
      "Flawless deployments with measurable ROI for businesses of all sizes",
    icon: "🚀",
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Tailored Business Solutions",
    description: "Customized strategies that scale with your evolving needs",
    icon: "✂️",
    color: "bg-teal-100 text-teal-600",
  },
  {
    title: "Ongoing Optimization",
    description: "Continuous support and improvements post-implementation",
    icon: "🔄",
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Results-Driven Approach",
    description: "We focus on KPIs that matter to your business growth",
    icon: "📈",
    color: "bg-green-100 text-green-600",
  },
];

export default function OurStrengths() {
  return (
    <div>
      <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {strengths.map((strength, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: "-16px", scale: 0.7 }}
            whileInView={{ opacity: 1, y: "0px", scale: 1 }}
            whileHover={{ y: -10 }}
            transition={{
              duration: 0.65,
              delay: Number(`0.${index + 1}`),
            }}
            className="relative group"
          >
            <div
              className={`absolute -inset-1 rounded-[20px] ${strength.color.replace(
                "bg-",
                "bg-opacity-20"
              )} blur opacity-75 group-hover:opacity-100 transition duration-200`}
            ></div>

            <div className="relative bg-background p-8 h-full rounded-xl shadow-sm border border-gray-100 group-hover:shadow-md transition-all duration-300">
              <div
                className={`text-4xl mb-6 w-16 h-16 rounded-full ${strength.color} flex items-center justify-center cursor-pointer`}
              >
                {strength.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 font-space-grotesk">
                {strength.title}
              </h3>
              <p className="text-muted-foreground font-outfit">
                {strength.description}
              </p>
            </div>

            <div className="custom-shape-divider-top-1755553519">
              <svg
                data-name="Layer 1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
              >
                <path
                  d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                  className="shape-fill"
                ></path>
              </svg>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: "-16px", scale: 0.7 }}
        whileInView={{ opacity: 1, y: "0px", scale: 1 }}
        className="mt-8 text-center"
      >
        <button className="px-8 py-3 bg-primary text-white cursor-pointer font-medium rounded-lg hover:bg-primary/70 transition-all duration-500 shadow-lg hover:shadow-foreground/20">
          Let's Transform Your Business
        </button>
      </motion.div>
    </div>
  );
}
