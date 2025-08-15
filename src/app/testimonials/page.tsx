import Navigation from "@/components/Navigation";

export default function Testimonials() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-primary mb-8">Testimonials</h1>
          <p className="text-lg text-muted-foreground">
            Hear from our satisfied clients about their experience with Obi
            Consulting Inc.
          </p>
        </div>
      </div>
    </main>
  );
}
