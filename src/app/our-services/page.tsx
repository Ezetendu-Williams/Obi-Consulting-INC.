"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const services = [
  { href: "/salesforce-implementation", title: "Salesforce Implementation", desc: "End-to-end delivery from discovery to launch and enablement.", img: "/feature-1.jpg" },
  { href: "/salesforce-project-management", title: "Salesforce Project Management", desc: "PMO rigor for scope, timeline, risk, and stakeholder success.", img: "/feature-2.jpg" },
  { href: "/salesforce-automation", title: "Salesforce Automation", desc: "Automate sales, service, and ops with scalable flows & triggers.", img: "/feature-3.jpg" },
  { href: "/salesforce-tutoring", title: "Salesforce Tutoring", desc: "Role-based training: admins, analysts, end users, and leaders.", img: "/feature-4.jpg" },
  { href: "/salesforce-cloud-solutions", title: "Salesforce Cloud Solutions", desc: "Sales, Service, Marketing, Experience—built to your needs.", img: "/feature-5.jpg" },
];

export default function OurServices() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.12 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Hero */}
        <section className="relative">
          <div className="absolute inset-0">
            <Image src="/aboutus-page-1.jpg" alt="Services banner" fill className="object-cover opacity-20" />
          </div>
          <div className="relative py-20 w-[90%] md:w-[86%] mx-auto">
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-bold text-primary font-outfit">Our Services</motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-3xl">Comprehensive Salesforce solutions tailored to your goals—delivered with precision, speed, and clarity.</motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-14 w-[90%] md:w-[86%] mx-auto">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, idx) => (
              <motion.div key={idx} variants={item} className="group relative overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm">
                <div className="relative h-40">
                  <Image src={svc.img} alt={svc.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary">{svc.title}</h3>
                  <p className="text-muted-foreground mt-2">{svc.desc}</p>
                  <Link href={svc.href} className="inline-block mt-4 text-primary hover:underline">Learn more →</Link>
                </div>
                <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Benefits band */}
        <section className="py-16 bg-muted/20">
          <div className="w-[90%] md:w-[86%] mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Why teams choose us</motion.h2>
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Certified expertise", d: "Hands-on Salesforce specialists across clouds." },
                { t: "Faster time-to-value", d: "Lean delivery with clear milestones." },
                { t: "Measurable outcomes", d: "Dashboards and KPIs aligned to your goals." },
                { t: "Enablement-first", d: "We train and transition your team for success." },
              ].map((b, i) => (
                <motion.div key={i} variants={item} className="rounded-2xl border border-border bg-background p-6">
                  <p className="text-lg font-semibold text-primary">{b.t}</p>
                  <p className="text-muted-foreground mt-2">{b.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
