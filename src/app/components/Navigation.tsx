"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Palette } from "lucide-react";
import { useTheme } from "next-themes";
import useTransition from "@/hooks/use-transition";

interface MenuItem {
  label: string;
  link: string;
  submenu?: MenuItem[];
}

const menuItems: MenuItem[] = [
  { label: "About", link: "/about-us" },
  {
    label: "What We Do",
    link: "#",
    submenu: [
      { label: "Our Services", link: "/our-services" },
      {
        label: "Salesforce Implementation",
        link: "/salesforce-implementation",
      },
      {
        label: "Salesforce Project Management",
        link: "/salesforce-project-management",
      },
      { label: "Salesforce Automation", link: "/salesforce-automation" },
      { label: "Salesforce Tutoring", link: "/salesforce-tutoring" },
      {
        label: "Salesforce Cloud Solutions",
        link: "/salesforce-cloud-solutions",
      },
    ],
  },
  { label: "Industries", link: "/industries" },
  { label: "Testimonials", link: "/testimonials" },
  { label: "Appointments", link: "/appointments" },
  { label: "Contacts", link: "/contacts" },
];

const themes = [
  { name: "Light Blue", value: "light-blue", primary: "oklch(0.6 0.15 240)" },
  { name: "Light Green", value: "light-green", primary: "oklch(0.6 0.15 140)" },
  {
    name: "Light Purple",
    value: "light-purple",
    primary: "oklch(0.6 0.15 280)",
  },
  { name: "Dark Blue", value: "dark-blue", primary: "oklch(0.4 0.15 240)" },
  { name: "Dark Green", value: "dark-green", primary: "oklch(0.4 0.15 140)" },
  { name: "Dark Purple", value: "dark-purple", primary: "oklch(0.4 0.15 280)" },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { handleClick } = useTransition();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  const handleThemeChange = (themeValue: string) => {
    const isDarkChoice = themeValue.startsWith("dark-");
    const baseMode = isDarkChoice ? "dark" : "light";
    if (typeof window !== 'undefined') {
      // Persist selection globally and per-mode so mode and color are independent
      window.localStorage.setItem('theme-variant', themeValue);
      window.localStorage.setItem(`theme-variant-${baseMode}`, themeValue);
      // Broadcast a custom event so listeners update immediately
      window.dispatchEvent(new Event('theme-variant-changed'));
    }
    // Switch base mode only if needed; keeps mode/color independent
    setTheme(baseMode);
    setIsThemeDropdownOpen(false);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  console.log(theme, resolvedTheme);
  

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border"
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div variants={itemVariants} className="flex-shrink-0">
            <Link href="/" onClick={(e) => handleClick(e, "/")}>
              <Image
                src="/logo.png"
                alt="Obi Consulting Inc Logo"
                width={120}
                height={40}
                className="w-[40px]"
              />
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <motion.div
                key={item.label}
                variants={itemVariants}
                className="relative"
                onMouseEnter={() =>
                  item.submenu && setActiveDropdown(item.label)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.submenu ? (
                  <div className="relative">
                    <button
                      className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors font-outfit"
                      onClick={() => handleDropdownToggle(item.label)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-64 bg-background rounded-lg shadow-lg border border-border py-2"
                        >
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.link}
                              onClick={(e) => handleClick(e, subItem.link)}
                              className="block px-4 py-2 text-sm text-foreground hover:text-primary transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.link}
                    onClick={(e) => handleClick(e, item.link)}
                    className="text-foreground hover:text-primary transition-colors font-outfit"
                  >
                    {item.label}
                  </Link>
                )}
              </motion.div>
            ))}

            {/* Theme Switcher */}
            <motion.div
              variants={itemVariants}
              className="relative"
              onMouseEnter={() => setIsThemeDropdownOpen(true)}
              onMouseLeave={() => setIsThemeDropdownOpen(false)}
            >
              <button className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors font-outfit">
                <span>Themes</span>
                <Palette className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {isThemeDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-background rounded-lg shadow-lg border border-border py-2"
                  >
                    {themes.map((themeOption) => (
                      <button
                        key={themeOption.value}
                        onClick={() => handleThemeChange(themeOption.value)}
                        className="w-full text-left px-4 py-2 text-sm text-foreground hover:text-primary transition-colors"
                      >
                        {themeOption.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Mobile Theme Switcher */}
          <motion.div variants={itemVariants} className="md:hidden relative">
            <button
              onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
              className="flex items-center space-x-2 text-foreground hover:text-primary transition-colors font-outfit mr-4"
            >
              <Palette className="w-5 h-5" />
            </button>
            <AnimatePresence>
              {isThemeDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 mt-2 w-48 bg-popover rounded-lg shadow-lg border border-border py-2 z-50"
                >
                  {themes.map((themeOption) => (
                    <button
                      key={themeOption.value}
                      onClick={() => handleThemeChange(themeOption.value)}
                      className="w-full text-left px-4 py-2 text-sm text-popover-foreground hover:bg-accent transition-colors"
                    >
                      {themeOption.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Mobile menu button */}
          <motion.div variants={itemVariants} className="md:hidden">
            <button
              ref={menuButtonRef}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground hover:text-primary"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </motion.div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              ref={mobileMenuRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-border"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                {menuItems.map((item) => (
                  <div key={item.label}>
                    {item.submenu ? (
                      <div>
                        <button
                          onClick={() => handleDropdownToggle(item.label)}
                          className="w-full text-left px-3 py-2 text-foreground hover:bg-accent rounded-md transition-colors font-outfit"
                        >
                          {item.label}
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-4 space-y-1"
                            >
                              {item.submenu.map((subItem) => (
                                <Link
                                  key={subItem.label}
                                  href={subItem.link}
                                  onClick={(e) => handleClick(e, subItem.link)}
                                  className="block px-3 py-2 text-sm text-muted-foreground hover:bg-accent rounded-md transition-colors"
                                >
                                  {subItem.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.link}
                        onClick={(e) => handleClick(e, item.link)}
                        className="block px-3 py-2 text-foreground hover:bg-accent rounded-md transition-colors font-outfit"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
