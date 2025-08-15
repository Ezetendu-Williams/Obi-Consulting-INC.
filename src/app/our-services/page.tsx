import Navigation from "@/components/Navigation";

export default function OurServices() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-primary mb-8">Our Services</h1>
          <p className="text-lg text-muted-foreground">
            Discover our comprehensive range of Salesforce services designed to
            elevate your business.
          </p>
        </div>
      </div>
    </main>
  );
}
