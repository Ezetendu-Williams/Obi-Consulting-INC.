"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SalesforceProjectManagement() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.12 } } };
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0">
            <Image src="/feature-7.jpg" alt="Project management" fill className="object-cover opacity-20" />
          </div>
          <div className="relative py-20 w-[90%] md:w-[86%] mx-auto">
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-bold text-primary">Salesforce Project Management</motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-3xl">PMO-aligned delivery, stakeholder engagement, and risk management that keep you on track.</motion.p>
          </div>
        </section>

        {/* Alternating sections */}
        <section className="py-16 w-[90%] md:w-[86%] mx-auto">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="space-y-10">
            {[0,1,2].map((i) => (
              <motion.div key={i} variants={item} className={`grid md:grid-cols-2 gap-8 items-center`}>
                <div className={`${i % 2 === 0 ? 'order-1' : 'order-2'}`}>
                  <h3 className="text-2xl font-semibold text-primary">{['Governed execution','Communication rhythm','Value tracking'][i]}</h3>
                  <p className="text-muted-foreground mt-2">{[
                    'Clear scope, change control, and RAID management.',
                    'Cadenced demos, steering updates, and stakeholder alignment.',
                    'KPIs, OKRs, and benefits realization monitored every sprint.',
                  ][i]}</p>
                </div>
                <div className={`${i % 2 === 0 ? 'order-2' : 'order-1'} relative h-56 rounded-xl overflow-hidden border border-border`}>
                  <Image src={`/feature-${i+8}.jpg`} alt="Section" fill className="object-cover" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
