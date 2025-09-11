"use client";

import Navigation from "@/app/components/Navigation";
import WhyWeStandOut from "./components/WhyWeStandOut";
import OurStrengths from "./components/OurStrengths";
import YearsOfExperience from "./components/YearsOfExperience";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutUs() {

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Existing sections */}
        <section className="py-20 w-[90%] md:w-[86%] mx-auto bg-background">
          <div className="max-w-7xl mx-auto">
            <WhyWeStandOut />
            <OurStrengths />
            <YearsOfExperience />
          </div>
        </section>

        {/* Hero banner */}
        <section className="relative">
          <div className="absolute inset-0">
            <Image src="/about-us-2.jpg" alt="About banner" fill className="object-cover opacity-20" />
          </div>
          <div className="relative py-16 w-[90%] md:w-[86%] mx-auto">
            <motion.h1 initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-bold text-primary">About Obi Consulting</motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-3 text-lg text-muted-foreground max-w-3xl">We help organizations launch, scale, and optimize Salesforce—pairing craftsmanship with measurable outcomes.</motion.p>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16 w-[90%] md:w-[86%] mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Mission, Vision & Values</motion.h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { t: "Mission", d: "Deliver Salesforce solutions that create clarity and unlock momentum." },
              { t: "Vision", d: "Empower teams to operate at their best with data and automation." },
              { t: "Values", d: "Transparency, accountability, craftsmanship, and measurable results." },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.1 }} className="rounded-2xl border border-border bg-background p-6">
                <p className="text-lg font-semibold text-primary">{c.t}</p>
                <p className="text-muted-foreground mt-2">{c.d}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Journey timeline */}
        <section className="py-16 bg-muted/20">
          <div className="w-[90%] md:w-[86%] mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Our Journey</motion.h2>
            <div className="mt-10 relative">
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 h-full w-px bg-border" />
              <div className="space-y-8">
                {[
                  { y: "2018", t: "Founded", d: "Started with a mission to deliver pragmatic Salesforce outcomes." },
                  { y: "2020", t: "10+ launches", d: "Scaled delivery with a repeatable implementation playbook." },
                  { y: "2022", t: "Industry expansion", d: "Served finance, nonprofit, healthcare, and retail teams." },
                  { y: "2024", t: "Enablement-first", d: "Formalized training programs for admins and end users." },
                ].map((e, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }} className="relative grid sm:grid-cols-2 gap-6 items-start">
                    <div className={`sm:text-right ${i % 2 === 0 ? 'sm:pr-8' : 'sm:order-2 sm:pl-8'}`}>
                      <p className="text-primary font-semibold">{e.y}</p>
                      <p className="text-foreground text-lg mt-1">{e.t}</p>
                      <p className="text-muted-foreground mt-1">{e.d}</p>
                    </div>
                    <div className={`${i % 2 === 0 ? 'sm:order-2 sm:pl-8' : 'sm:pr-8'} relative`}></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-16 w-[90%] md:w-[86%] mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Leadership</motion.h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: "Alex Obi", r: "Founder & Principal", img: "/testimonial-1.jpg" },
              { n: "Maya Patel", r: "Head of Delivery", img: "/testimonial-2.jpg" },
              { n: "Ethan Brooks", r: "Lead Architect", img: "/testimonial-3.jpg" },
              { n: "Lena Torres", r: "Enablement Lead", img: "/testimonial-4.jpg" },
            ].map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.1 }} className="rounded-2xl border border-border bg-background p-6">
                <div className="relative w-full h-48 rounded-xl overflow-hidden">
                  <Image src={m.img} alt={m.n} fill className="object-cover" />
                </div>
                <p className="mt-4 text-primary font-semibold">{m.n}</p>
                <p className="text-muted-foreground text-sm">{m.r}</p>
                <p className="text-muted-foreground text-sm mt-2">Focused on outcomes, clarity, and sustainable architecture.</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why choose us */}
        <section className="py-16 bg-muted/20">
          <div className="w-[90%] md:w-[86%] mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Why choose us</motion.h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Transparency", d: "Clear scope, timelines, and decisions—no surprises." },
                { t: "Accountability", d: "Owners, risks, and mitigations documented and tracked." },
                { t: "Efficiency", d: "Lean delivery and reusable accelerators." },
                { t: "Enablement", d: "Training and handover for long-term success." },
              ].map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }} className="rounded-2xl border border-border bg-background p-6">
                  <p className="text-lg font-semibold text-primary">{c.t}</p>
                  <p className="text-muted-foreground mt-2">{c.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-14 w-[90%] md:w-[86%] mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">Trusted by</motion.h2>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-80">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="h-10 bg-muted/30 rounded-lg" />
            ))}
          </div>
        </section>

        {/* Testimonials (reusing styling) */}
        <section className="py-16 bg-muted/20">
          <div className="w-[90%] md:w-[86%] mx-auto">
            <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-2xl md:text-3xl font-semibold text-primary text-center">What clients say</motion.h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { n: "Sarah Johnson", r: "Sales Director", q: "Transformed our implementation—productivity up 40%.", img: "/testimonial-1.jpg" },
                { n: "Michael Chen", r: "Operations Manager", q: "Streamlined sales and dashboards with real-time insights.", img: "/testimonial-2.jpg" },
                { n: "Emily Rodriguez", r: "Marketing Director", q: "Automated lead nurturing; higher conversions.", img: "/testimonial-3.jpg" },
                { n: "David Thompson", r: "CEO", q: "Scaled from 10 to 100+ users seamlessly.", img: "/testimonial-4.jpg" },
              ].map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }} className="group relative overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm p-6">
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden">
                        <Image src={t.img} alt={t.n} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-primary">{t.n}</p>
                        <p className="text-xs text-muted-foreground">{t.r}</p>
                      </div>
                    </div>
                    <p className="text-foreground/90 leading-relaxed">“{t.q}”</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
