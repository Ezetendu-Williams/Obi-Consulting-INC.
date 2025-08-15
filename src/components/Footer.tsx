"use client";

import React, { useState, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Twitter, MessageCircle, Linkedin, Instagram, CheckCircle } from 'lucide-react';
import useTransition from '@/hooks/use-transition';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [showModal, setShowModal] = useState(false);
  const {handleClick} = useTransition()

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    setShowModal(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: ''
    });
  };

  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        setShowModal(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showModal]);


  const sitemapLinks = [
    { name: 'Home', link: '/' },
    { name: 'About', link: '/about' },
    { name: 'Our Services', link: '/services' },
    { name: 'Industries', link: '/industries' },
    { name: 'Testimonial', link: '/testimonials' },
    { name: 'Appointment', link: '/appointment' },
    { name: 'Contact Us', link: '/contact' }
  ];

  const serviceLinks = [
    { name: 'Salesforce Implementation', link: '/services/implementation' },
    { name: 'Salesforce Project Management', link: '/services/project-management' },
    { name: 'Salesforce Automation', link: '/services/automation' },
    { name: 'Salesforce Tutoring', link: '/services/tutoring' },
    { name: 'Salesforce Cloud Solutions', link: '/services/cloud-solutions' }
  ];

  const cloudLinks = [
    { name: 'Sales Cloud', link: '/cloud/sales' },
    { name: 'Service Cloud', link: '/cloud/service' },
    { name: 'Marketing Cloud', link: '/cloud/marketing' },
    { name: 'Experience Cloud', link: '/cloud/experience' },
    { name: 'Financial Services Cloud', link: '/cloud/financial-services' },
    { name: 'Nonprofit Cloud', link: '/cloud/nonprofit' }
  ];

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: MessageCircle, href: 'https://wa.me/your-number', label: 'WhatsApp' },
    { icon: Linkedin, href: 'https://linkedin.com/company/obi-consulting', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="relative bg-background overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, currentColor 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Additional pattern overlay for contact form area */}
        <div className="absolute left-0 top-0 w-full lg:w-1/2 h-full opacity-3">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20px 20px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Section - Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-background/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-border/20">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-primary mb-3">
                    Let&apos;s Connect & Transform Together
                  </h2>
                  <p className="text-primary/80 text-lg">
                    Ready to elevate your Salesforce journey? We&apos;re here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background/80 text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                      />
                    </motion.div>
                    
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background/80 text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                      />
                    </motion.div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background/80 text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                      />
                    </motion.div>
                    
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <input
                        type="text"
                        name="company"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-background/80 text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    whileFocus={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <textarea
                      name="message"
                      placeholder="Tell us about your project or requirements..."
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background/80 text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none"
                    />
                  </motion.div>

                  <motion.button
                    onClick={handleSubmit}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-primary text-primary-foreground px-6 py-4 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Send size={20} />
                    Send Message
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Section - Footer Links */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              {/* Links Grid */}
              <div className="grid sm:grid-cols-3 gap-8">
                {/* Sitemaps */}
                <div>
                  <h3 className="text-primary font-semibold mb-6 text-lg">Sitemap</h3>
                  <ul className="space-y-3">
                    {sitemapLinks.map((link, index) => (
                      <motion.li key={index}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <a
                          href={link.link}
                          onClick={(e) => handleClick(e, link.link)}
                          className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer"
                        >
                          {link.name}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Services */}
                <div>
                  <h3 className="text-primary font-semibold mb-6 text-lg">Services</h3>
                  <ul className="space-y-3">
                    {serviceLinks.map((link, index) => (
                      <motion.li key={index}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <a
                          href={link.link}
                          onClick={(e) => handleClick(e, link.link)}
                          className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer text-sm"
                        >
                          {link.name}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Cloud Solutions */}
                <div>
                  <h3 className="text-primary font-semibold mb-6 text-lg">Cloud</h3>
                  <ul className="space-y-3">
                    {cloudLinks.map((link, index) => (
                      <motion.li key={index}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <a
                          href={link.link}
                          onClick={(e) => handleClick(e, link.link)}
                          className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer text-sm"
                        >
                          {link.name}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Company Description */}
              <div className="pt-8 border-t border-border/30">
                <p className="text-primary mb-6 text-lg font-medium">
                  Obi Consulting is a trusted Salesforce partner.
                </p>
                
                {/* Social Media Icons */}
                <div className="flex gap-4 mb-8">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-12 h-12 bg-muted/20 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>

                {/* Copyright */}
                <p className="text-primary/80">
                  © {currentYear} All rights reserved.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-background border border-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                onClick={() => setShowModal(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <X size={20} />
              </motion.button>
              
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="text-green-600 dark:text-green-400" size={32} />
                </motion.div>
                
                <motion.h3
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-bold text-primary mb-3"
                >
                  🎉 Thank You!
                </motion.h3>
                
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-primary/80 mb-6 leading-relaxed"
                >
                  Your message has been received. Our team will get back to you shortly.
                </motion.p>
                
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 2.5, ease: "linear" }}
                  className="h-1 bg-primary/20 rounded-full overflow-hidden"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.5, duration: 2.5, ease: "linear" }}
                    className="h-full bg-primary rounded-full"
                  />
                </motion.div>
                
                <p className="text-xs text-muted-foreground mt-2">
                  Auto-closing in 3 seconds...
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;