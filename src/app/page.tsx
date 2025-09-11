import Navigation from "@/app/components/Navigation";
import Hero from "@/app/components/Hero";
import AboutSection from "@/app/components/AboutSection";
import FeaturesSection from "@/app/components/FeaturesSection";
import RecentProjectsSection from "@/app/components/RecentProjectsSection";
import BookSessionNewsletter from "@/app/components/BookSessionNewsletter";
import TestimonialSlider from "@/app/components/TestimonialSlider";
import Footer from "@/components/footer/Footer";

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
