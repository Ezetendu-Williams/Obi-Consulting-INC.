"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SalesforceCloudSolutions() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.12 } } };
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0">
            <Image src="/feature-8.jpg" alt="Cloud Solutions" fill className="object-cover opacity-20" />
          </div>
          <div className="relative py-20 w-[90%] md:w-[86%] mx-auto">
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-bold text-primary">Salesforce Cloud Solutions</motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-3xl">Sales, Service, Marketing, and Experience Clouds configured for your teams and customers.</motion.p>
          </div>
        </section>

        {/* Offerings */}
        <section className="py-16 w-[90%] md:w-[86%] mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">What we deliver</motion.h2>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "Sales Cloud", d: "Pipelines, forecasting, CPQ alignment." },
              { t: "Service Cloud", d: "Omni-channel service, SLAs, and Knowledge." },
              { t: "Marketing Cloud", d: "Journeys, segmentation, and analytics." },
              { t: "Experience Cloud", d: "Portals for partners, customers, and alumni." },
            ].map((s, i) => (
              <motion.div key={i} variants={item} className="rounded-2xl border border-border bg-background p-6">
                <p className="text-lg font-semibold text-primary">{s.t}</p>
                <p className="text-muted-foreground mt-2">{s.d}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
