export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative pt-16 md:pt-24 pb-10 md:pb-12"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Heading */}
        <h2 id="about-heading" className="section-heading text-center">
          About Me
        </h2>

        {/* Text Content - Center Aligned */}
        <div className="space-y-6 max-w-3xl mx-auto text-center mt-6">
          <p className="text-muted-foreground text-lg leading-relaxed">
            I'm a Computer Science student at COMSATS University Islamabad, Wah Campus, graduating in 2027. I build AI-powered full-stack applications focused on practical, real-world usability.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed">
            My flagship project, SkillLoom, is an AI-driven hiring platform for Pakistan's informal textile workforce — combining biometric verification, smart job matching, and demand heatmaps to connect 15M+ workers with employers.
          </p>

          <p className="text-muted-foreground text-lg leading-relaxed">
            I've completed 4 internships across AI/ML Engineering, Python development, and DevOps — including at Pakistan Ordnance Factories (POF), and earning a Best Performance Award at DevelopersHub Corporation.
          </p>
        </div>
      </div>
    </section>
  );
}
