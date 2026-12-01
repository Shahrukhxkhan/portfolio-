import ReactGA from 'react-ga4';
import { Link as ScrollLink } from "react-scroll";
import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { Suspense, lazy } from "react";

const HeroGeometry = lazy(() =>
  import("./three/HeroGeometry").then((m) => ({ default: m.HeroGeometry }))
);

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative min-h-[88vh] flex items-center justify-center pt-24 pb-12 z-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="z-10">
            {/* Eyebrow */}
            <p className="mb-4 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
              Wah Cantt, Pakistan · CS &apos;27
            </p>

            {/* Main Heading */}
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-foreground mb-4 tracking-tight leading-[1.06]"
            >
              Muhammad
              <br />
              Shahrukh Khan
            </h1>

            <p className="text-lg md:text-xl font-medium text-accent mb-5">
              AI/ML &amp; Full-Stack Engineer
            </p>

            {/* Subheading */}
            <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Final-year CS student building production ML pipelines, FastAPI backends, and full-stack web &amp; mobile products.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
              <ScrollLink
                to="projects"
                href="#projects"
                smooth={true}
                duration={500}
                aria-label="View Projects Section"
                onClick={() => {
                  ReactGA.event({
                    category: 'Hero',
                    action: 'Button Click',
                    label: 'View My Work'
                  });
                }}
                className="px-7 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors duration-200 cursor-pointer text-center"
              >
                View My Work
              </ScrollLink>
              <a
                href="/resume.pdf"
                download
                aria-label="Download Muhammad Shahrukh Khan's Resume"
                onClick={() => {
                  ReactGA.event({
                    category: 'Hero',
                    action: 'Button Click',
                    label: 'Download Resume'
                  });
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 border border-border bg-card text-foreground rounded-lg font-semibold hover:border-foreground/30 transition-colors duration-200 text-center"
              >
                Resume
                <ArrowUpRight size={16} className="text-muted-foreground" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-5">
              <a
                href="https://github.com/Shahrukhxkhan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Shahrukh Khan on GitHub"
                onClick={() => ReactGA.event({ category: 'Social', action: 'Click', label: 'GitHub - Hero' })}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/shahrukhxkhan/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Shahrukh Khan on LinkedIn"
                onClick={() => ReactGA.event({ category: 'Social', action: 'Click', label: 'LinkedIn - Hero' })}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Linkedin size={22} />
              </a>
            </div>
          </div>

          {/* Right Column - 3D Geometry */}
          <div
            className="w-full h-96 lg:h-[500px] relative"
            style={{ position: 'relative', zIndex: 20 }}
          >
            <Suspense fallback={<div className="w-full h-full bg-transparent" />}>
              <HeroGeometry />
            </Suspense>
          </div>
        </div>

      </div>
    </section>
  );
}
