import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border bg-card/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="text-xl font-bold font-heading tracking-tight text-foreground">
              MSK
            </div>
            <p className="text-muted-foreground text-sm max-w-xs">
              AI/ML &amp; Full-Stack Engineer — Wah Cantt, Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-foreground font-semibold text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" aria-label="Learn more about Muhammad Shahrukh Khan" className="hover:text-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" aria-label="Explore Technical Skills" className="hover:text-foreground transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" aria-label="View Key Projects" className="hover:text-foreground transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" aria-label="View Professional Experience" className="hover:text-foreground transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#certifications" aria-label="View Certifications and Recognition" className="hover:text-foreground transition-colors">
                  Certifications
                </a>
              </li>
              <li>
                <a href="#blog" aria-label="Read Technical Blog Notes" className="hover:text-foreground transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" aria-label="Get in touch with Muhammad Shahrukh Khan" className="hover:text-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-foreground font-semibold text-sm">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/Shahrukhxkhan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Shahrukh Khan on GitHub"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors duration-200"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/shahrukhxkhan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Shahrukh Khan on LinkedIn"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors duration-200"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:shahrukh032003@gmail.com"
                aria-label="Email Muhammad Shahrukh Khan"
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors duration-200"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>
              © {currentYear} Muhammad Shahrukh Khan. All rights reserved.
            </p>
            <p className="font-mono text-xs">
              shahrukhxkhan.vercel.app
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
