"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  { name: "Sarah Johnson", role: "Sales Director, TechFlow Solutions", quote: "Obi Consulting transformed our Salesforce implementation completely. Productivity up 40% across the team.", image: "/testimonial-1.jpg" },
  { name: "Michael Chen", role: "Operations Manager, Global Retail Corp", quote: "Game-changer. Streamlined sales process and dashboards with real-time insights.", image: "/testimonial-2.jpg" },
  { name: "Emily Rodriguez", role: "Marketing Director, Innovate Marketing", quote: "Lead nurturing is now fully automated—hours saved every week, higher conversions.", image: "/testimonial-3.jpg" },
  { name: "David Thompson", role: "CEO, Startup Ventures", quote: "Scaled from 10 to 100+ CRM users seamlessly. Strategic and reliable partner.", image: "/testimonial-4.jpg" },
  { name: "Lisa Wang", role: "Customer Success Manager, Service Excellence Inc", quote: "Service Cloud overhaul cut response times dramatically and improved CSAT.", image: "/testimonial-5.jpg" },
  { name: "Robert Martinez", role: "IT Director, Manufacturing Plus", quote: "Flawless ERP ↔ Salesforce integration tailored to complex processes.", image: "/testimonial-6.jpg" },
  { name: "Jennifer Adams", role: "VP of Sales, Growth Partners", quote: "Sales Cloud optimization boosted efficiency by 60%. Forecasting is rock solid.", image: "/testimonial-7.jpg" },
  { name: "Christopher Lee", role: "Business Analyst, Data Insights Co", quote: "Analytics that actually move decisions forward. Night-and-day difference.", image: "/testimonial-8.jpg" },
  { name: "Amelia Zhang", role: "VP Sales, LumaTech", quote: "32% lift in conversion within 60 days. Repeatable playbook and great training.", image: "/testimonial-9.jpg" },
  { name: "Marcus Lee", role: "Head of CX, FinCraft", quote: "Impressive execution. On time, under budget, and delightful to work with.", image: "/testimonial-10.jpg" },
  { name: "Priya Nair", role: "Ops Director, NovaHealth", quote: "Automations removed manual work every week—clean build and smooth rollout.", image: "/testimonial-11.jpg" },
  { name: "Daniel Ortega", role: "CTO, AeroLogix", quote: "Expert advice, crisp execution, spotless documentation. True partnership.", image: "/testimonial-12.jpg" },
];

export default function Testimonials() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <section className="py-20 w-[90%] md:w-[86%] mx-auto bg-background">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-14">
              <h1 className="text-4xl md:text-5xl font-bold text-primary font-outfit">What clients say</h1>
              <p className="text-muted-foreground mt-3 text-lg">Real results from teams we empower.</p>
            </motion.div>

            {/* Grid: 4 in a row on large screens */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {testimonials.map((t, idx) => (
                <motion.div key={idx} variants={item} className="group relative overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm p-6">
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden">
                        <Image src={t.image} alt={t.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-primary">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                    <p className="text-foreground/90 leading-relaxed">“{t.quote}”</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-16 rounded-2xl border border-border p-8 text-center bg-gradient-to-br from-primary/5 via-background to-background">
              <h3 className="text-xl md:text-2xl font-semibold text-primary">Ready to write your success story?</h3>
              <p className="text-muted-foreground mt-2">Book an appointment and let’s plan your roadmap.</p>
              <a href="/appointments" className="inline-block mt-5 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">Book an appointment</a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
