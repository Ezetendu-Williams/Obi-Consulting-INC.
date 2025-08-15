"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    occupation: "Sales Director",
    company: "TechFlow Solutions",
    rating: 5,
    text: "Obi Consulting transformed our Salesforce implementation completely. Their expertise in automation and custom workflows increased our team's productivity by 40%. The training they provided was exceptional.",
    image: "/testimonial-1.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    occupation: "Operations Manager",
    company: "Global Retail Corp",
    rating: 5,
    text: "Working with Obi Consulting was a game-changer for our business. They streamlined our entire sales process and created custom dashboards that give us real-time insights we never had before.",
    image: "/testimonial-2.jpg"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    occupation: "Marketing Director",
    company: "Innovate Marketing",
    rating: 5,
    text: "The Salesforce automation solutions they built for us are incredible. Our lead nurturing process is now completely automated, saving us hours every week while improving conversion rates.",
    image: "/testimonial-3.jpg"
  },
  {
    id: 4,
    name: "David Thompson",
    occupation: "CEO",
    company: "Startup Ventures",
    rating: 5,
    text: "Obi Consulting helped us scale our CRM from 10 users to 100+ seamlessly. Their strategic approach and ongoing support have been invaluable to our growth journey.",
    image: "/testimonial-4.jpg"
  },
  {
    id: 5,
    name: "Lisa Wang",
    occupation: "Customer Success Manager",
    company: "Service Excellence Inc",
    rating: 5,
    text: "Their Service Cloud implementation revolutionized how we handle customer support. The automated case routing and knowledge base integration have dramatically improved our response times.",
    image: "/testimonial-5.jpg"
  },
  {
    id: 6,
    name: "Robert Martinez",
    occupation: "IT Director",
    company: "Manufacturing Plus",
    rating: 5,
    text: "The integration work Obi Consulting did between our ERP system and Salesforce was flawless. They understood our complex business processes and delivered exactly what we needed.",
    image: "/testimonial-6.jpg"
  },
  {
    id: 7,
    name: "Jennifer Adams",
    occupation: "VP of Sales",
    company: "Growth Partners",
    rating: 5,
    text: "Their Sales Cloud optimization increased our team's efficiency by 60%. The custom forecasting models and pipeline management tools they built are now essential to our daily operations.",
    image: "/testimonial-7.jpg"
  },
  {
    id: 8,
    name: "Christopher Lee",
    occupation: "Business Analyst",
    company: "Data Insights Co",
    rating: 5,
    text: "Obi Consulting's analytics and reporting solutions gave us insights we never knew were possible. Their expertise in Salesforce Analytics transformed how we make data-driven decisions.",
    image: "/testimonial-8.jpg"
  }
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, currentIndex]);

  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9, y: -20 }
  };

  return (
    <section className="py-20 bg-muted/20 dark:bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-primary font-space-grotesk mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground font-outfit max-w-3xl mx-auto">
            Discover why businesses across industries trust Obi Consulting to transform their Salesforce experience.
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div 
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
          </button>

          {/* Testimonial Cards Container */}
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <motion.div
                    className="bg-background border border-border rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 max-w-2xl mx-auto"
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    {/* Star Rating */}
                    <div className="flex items-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="text-lg text-muted-foreground font-outfit leading-relaxed mb-8 italic">
                      &quot;{testimonial.text}&quot;
                    </blockquote>

                    {/* Author Info */}
                    <div className="flex items-center space-x-4">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary font-space-grotesk">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground font-outfit">
                          {testimonial.occupation} at {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-primary scale-125"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
