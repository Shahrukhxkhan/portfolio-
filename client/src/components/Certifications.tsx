import { certifications } from "@/data/certifications";
import { Award } from "lucide-react";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative pt-4 md:pt-6 pb-10 md:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <h2 id="certifications-heading" className="section-heading">
          Certifications & Recognition
        </h2>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="p-6 rounded-lg bg-card border border-border hover:border-foreground/25 transition-colors duration-200 space-y-4 h-full"
            >
              {/* Icon & Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-lg bg-muted/60 border border-border flex items-center justify-center text-foreground">
                  <Award size={20} />
                </div>
                {cert.badge && (
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                      cert.badgeType === "green"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                        : "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                    }`}
                  >
                    {cert.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-1.5">
                  {cert.name}
                </h3>
                <p className="text-muted-foreground text-sm font-medium mb-1">
                  {cert.issuer}
                </p>
                <p className="text-muted-foreground/80 text-xs font-mono">{cert.year}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
