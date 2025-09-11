"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { motion } from "framer-motion";

const industries = [
  {
    title: "Financial Services",
    description:
      "From wealth management to retail banking, we implement compliant Salesforce solutions that accelerate growth and improve visibility.",
  },
  {
    title: "Nonprofits & NGOs",
    description:
      "We help mission-driven teams launch donor journeys, streamline grants, and unlock impact reporting.",
  },
  {
    title: "Retail & E-commerce",
    description:
      "Unify storefronts, service, and marketing with connected customer data and automation that converts.",
  },
  {
    title: "Healthcare & Life Sciences",
    description:
      "HIPAA-conscious implementations for coordinated care, engagement, and secure patient experiences.",
  },
  {
    title: "Education & eLearning",
    description:
      "Student lifecycle, enrollment, and alumni engagement—powered by scalable, modern CRM.",
  },
  {
    title: "Professional Services",
    description:
      "Forecasting, utilization, and project delivery—run your practice with clarity and efficiency.",
  },
];

export default function Industries() {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <section className="py-20 w-[90%] md:w-[86%] mx-auto bg-background">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-primary font-outfit">Industries We Serve</h1>
              <p className="text-muted-foreground mt-3 text-lg max-w-3xl mx-auto">
                We understand the nuances of each industry and tailor our Salesforce solutions accordingly.
              </p>
            </motion.div>

            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind, idx) => (
                <motion.div key={idx} variants={item} className="group relative overflow-hidden rounded-2xl border border-border bg-background/60 backdrop-blur-sm p-6">
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <h3 className="text-xl font-semibold text-primary mb-2">{ind.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{ind.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-16 rounded-2xl border border-border p-8 text-center bg-gradient-to-br from-primary/5 via-background to-background">
              <h3 className="text-xl md:text-2xl font-semibold text-primary">Not seeing your industry?</h3>
              <p className="text-muted-foreground mt-2">We adapt to your context. Let’s discuss your goals.</p>
              <a href="/appointments" className="inline-block mt-5 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">Book an appointment</a>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
