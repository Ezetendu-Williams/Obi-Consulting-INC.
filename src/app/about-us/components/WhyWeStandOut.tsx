"use client"

import { motion, Variants } from "framer-motion";

const fadeIn: Variants = {
  initial: { opacity: 0, scale: 0.6 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8 },
  },
};

export default function WhyWeStandOut() {
  return (
    <motion.div className="text-center mb-16">
      <motion.h2
        variants={fadeIn}
        initial="initial"
        animate="animate"
        className="text-[22px] md:text-[34px] font-bold text-foreground mb-4 font-space-grotesk"
      >
        Why <span className="text-primary">Obi Consulting</span> Stands Out
      </motion.h2>
      <motion.p
        variants={fadeIn}
        initial="initial"
        animate="animate"
        transition={{ delay: 0.4 }}
        className="md:text-[18px] text-[15px] text-muted-foreground font-outfit mx-auto"
      >
        At Obi Consulting Inc., we don’t just implement Salesforce—we elevate
        it. As a boutique Salesforce consultancy, we blend deep technical
        expertise with a passion for solving real business challenges. Whether
        you need seamless CRM integration, process automation, or data-driven
        insights, we craft tailored solutions that drive efficiency, growth, and
        long-term success. <br /> <br /> Founded by a certified Salesforce
        expert with years of hands-on experience, we take pride in being more
        than consultants—we’re your strategic allies in the cloud. Let’s turn
        your Salesforce investment into a competitive advantage.
      </motion.p>
    </motion.div>
  );
}
