"use client";

import Navigation from "@/app/components/Navigation";
import Footer from "@/components/footer/Footer";
import { InlineWidget, useCalendlyEventListener } from "react-calendly";
import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { loadStripe } from "@stripe/stripe-js";

export default function Appointments() {
  const [scheduledEventUri, setScheduledEventUri] = useState<string | null>(null);
  const [isPaying, setIsPaying] = useState(false);

  useCalendlyEventListener({
    onEventScheduled: (e) => {
      setScheduledEventUri(e?.data?.payload?.event?.uri || "");
    },
  });

  const handlePay = useCallback(async () => {
    if (!scheduledEventUri) return;
    try {
      setIsPaying(true);
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 5000,
          currency: "cad",
          description: "Consultation Appointment",
          calendlyEventUri: scheduledEventUri,
        }),
      });
      const data = await res.json();
      if (data?.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      if (data?.sessionId) {
        const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");
        if (!stripe) throw new Error("Stripe not initialized");
        await stripe.redirectToCheckout({ sessionId: data.sessionId });
        return;
      }
      alert("Payment initialization failed. Please try again.");
    } catch (err) {
      alert("Unable to start checkout. Please try again later.");
    } finally {
      setIsPaying(false);
    }
  }, [scheduledEventUri]);

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.12 } } };
  const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        {/* Hero */}
        <section className="py-16 w-[90%] md:w-[86%] mx-auto bg-background">
          <div className="max-w-7xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-bold text-primary">Book an Appointment</h1>
              <p className="text-lg text-muted-foreground mt-3 max-w-3xl">
                Choose a time that works for you. Each consultation is billed at <span className="text-primary font-semibold">50 CAD</span>.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Booking + Summary */}
        <section className="pb-16 w-[90%] md:w-[86%] mx-auto">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid lg:grid-cols-3 gap-8">
            <motion.div variants={item} className="lg:col-span-2 rounded-2xl border border-border bg-background overflow-hidden">
              <InlineWidget
                url="https://calendly.com/"
                styles={{ height: "800px" }}
                pageSettings={{
                  hideEventTypeDetails: false,
                  hideLandingPageDetails: false,
                  primaryColor: "#3b82f6",
                }}
              />
            </motion.div>

            <motion.div variants={item} className="rounded-2xl border border-border bg-background p-6 h-max">
              <h3 className="text-xl font-semibold text-primary">Your booking</h3>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <p>Consultation fee: <span className="text-foreground font-medium">50 CAD</span></p>
                <p>Status: {scheduledEventUri ? <span className="text-primary">Timeslot selected</span> : "Awaiting timeslot selection"}</p>
              </div>
              <button
                disabled={!scheduledEventUri || isPaying}
                onClick={handlePay}
                className={`mt-6 w-full px-6 py-3 rounded-lg font-medium transition-colors ${
                  !scheduledEventUri || isPaying
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {isPaying ? "Processing..." : "Proceed to payment"}
              </button>
              <p className="mt-3 text-xs text-muted-foreground">After successful payment, your appointment will be confirmed.</p>
            </motion.div>
          </motion.div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
