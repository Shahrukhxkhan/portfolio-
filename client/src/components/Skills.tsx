import { skillCategories } from "@/data/skills";

const STATS = [
  { value: "4", label: "Internships Completed" },
  { value: "10+", label: "Projects Built" },
  { value: "3", label: "Real-World Systems" },
  { value: "2", label: "AI/ML Specializations" },
];

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative pt-10 md:pt-12 pb-10 md:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <h2 id="skills-heading" className="section-heading mb-8">
          Technical Skills
        </h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-lg bg-card border border-border text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Skills by Category */}
        <div className="space-y-10">
          {skillCategories.map((category) => (
            <div key={category.category} className="space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                {category.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-md bg-card border border-border text-foreground text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
