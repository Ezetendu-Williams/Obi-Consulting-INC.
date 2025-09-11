"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SalesforceImplementation() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.12 } } };
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0">
            <Image src="/feature-6.jpg" alt="Salesforce implementation" fill className="object-cover opacity-20" />
          </div>
          <div className="relative py-20 w-[90%] md:w-[86%] mx-auto">
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-bold text-primary">Salesforce Implementation</motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-3xl">From discovery to deployment, we implement Salesforce with a clear blueprint, strong governance, and enablement.</motion.p>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 w-[90%] md:w-[86%] mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Proven delivery process</motion.h2>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "Discovery", d: "Stakeholders, use cases, data model, risks." },
              { t: "Design", d: "Solution architecture and sprint plan." },
              { t: "Build", d: "Iterative configuration, dev, and reviews." },
              { t: "Launch", d: "UAT, training, and hypercare support." },
            ].map((s, i) => (
              <motion.div key={i} variants={item} className="rounded-2xl border border-border bg-background p-6">
                <p className="text-lg font-semibold text-primary">{s.t}</p>
                <p className="text-muted-foreground mt-2">{s.d}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Proof */}
        <section className="py-16 bg-muted/20">
          <div className="w-[90%] md:w-[86%] mx-auto">
            <motion.h3 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-xl md:text-2xl font-semibold text-primary text-center">Trusted by growing teams</motion.h3>
            <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="text-muted-foreground text-center mt-2">On-time launches, measurable KPIs, and empowered users.</motion.p>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
