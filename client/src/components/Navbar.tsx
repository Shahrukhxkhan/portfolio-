import { useEffect, useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      rafId = null;
      setIsScrolled(window.scrollY > 50);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { label: "About", to: "about" },
    { label: "Skills", to: "skills" },
    { label: "Projects", to: "projects" },
    { label: "Experience", to: "experience" },
    { label: "Certifications", to: "certifications" },
    { label: "Blog", to: "blog" },
    { label: "Contact", to: "contact" },
  ];


  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <motion.nav
        aria-label="Main Navigation"
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-card/85 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Scroll Progress Bar */}
        <div
          className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-[#2E75B6] to-[#00D4FF] transition-all duration-100 ease-out z-50"
          style={{ width: `${scrollProgress}%` }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <ScrollLink
              to="hero"
              href="#hero"
              smooth={true}
              duration={500}
              aria-label="Muhammad Shahrukh Khan Home"
              className="cursor-pointer"
            >
              <motion.div
                className="text-2xl font-bold bg-gradient-to-r from-[#2E75B6] to-[#00D4FF] bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
              >
                MSK
              </motion.div>
            </ScrollLink>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  href={`#${link.to}`}
                  smooth={true}
                  duration={500}
                  aria-label={`Navigate to ${link.label} section`}
                  className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-sm font-medium relative group font-body"
                  style={{ fontFamily: 'Open Sans, sans-serif', fontWeight: 500 }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#2E75B6] to-[#00D4FF] group-hover:w-full transition-all duration-300" />
                </ScrollLink>
              ))}

              {/* Theme Toggle Button */}
              {toggleTheme && (
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-card border border-border text-foreground hover:text-[#00D4FF] transition-all duration-300 focus:outline-none flex items-center justify-center transform active:scale-95"
                  aria-label="Toggle dark and light theme"
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-4 md:hidden">
              {toggleTheme && (
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-card border border-border text-foreground hover:text-[#00D4FF] transition-all duration-300 focus:outline-none flex items-center justify-center"
                  aria-label="Toggle dark and light theme"
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              )}
              <button
                className="text-[#00D4FF] hover:text-foreground transition-colors"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <motion.div
              className="md:hidden bg-card/95 backdrop-blur-md border-t border-border"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-4 space-y-4">
                {navLinks.map((link) => (
                  <ScrollLink
                    key={link.to}
                    to={link.to}
                    href={`#${link.to}`}
                    smooth={true}
                    duration={500}
                    aria-label={`Navigate to ${link.label} section`}
                    className="block text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-sm font-medium font-body"
                    style={{ fontFamily: 'Open Sans, sans-serif', fontWeight: 500 }}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </ScrollLink>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>
    </header>
  );
}
