import Navigation from "@/components/Navigation";

export default function Appointments() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-primary mb-8">
            Book an Appointment
          </h1>
          <p className="text-lg text-muted-foreground">
            Schedule a consultation with our Salesforce experts to discuss your
            business needs.
          </p>
        </div>
      </div>
    </main>
  );
}
