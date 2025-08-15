import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import FeaturesSection from "@/components/FeaturesSection";
import RecentProjectsSection from "@/components/RecentProjectsSection";
import BookSessionNewsletter from "@/components/BookSessionNewsletter";
import TestimonialSlider from "@/components/TestimonialSlider";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <AboutSection />
      <FeaturesSection />
      <RecentProjectsSection />
      <BookSessionNewsletter />
      <TestimonialSlider />
      <Footer />
    </main>
  );
}
