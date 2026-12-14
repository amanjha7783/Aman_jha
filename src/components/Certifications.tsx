import { Award, BookOpen, ExternalLink } from "lucide-react";
import { certifications, ibmCourses, type LearningEntry } from "../data/certifications";
import { Section } from "./ui";

function LearningGrid({ entries, title, courses = false }: { entries: LearningEntry[]; title: string; courses?: boolean }) {
  const Icon = courses ? BookOpen : Award;

  return (
    <div>
      <h3 className="font-display t-h3 font-bold">{title}</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map(({ title, issuer, date, credentialUrl, image }) => (
          <li key={title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-[var(--shadow-card)] transition-colors hover:border-accent focus-within:border-accent">
            {image && <img {...image} loading="lazy" decoding="async" className="aspect-video w-full border-b border-line bg-sunken object-contain" />}
            <div className="flex flex-1 flex-col items-start p-5">
              <span className="grid size-10 place-items-center rounded-lg bg-accent/10 text-accent" aria-hidden>
                <Icon size={19} />
              </span>
              <h4 className="mt-4 font-display text-lg leading-snug font-bold">{title}</h4>
              <p className="t-small mt-2 text-muted">{issuer}{date && ` · ${date}`}</p>
              {credentialUrl && (
                <div className="mt-auto pt-4">
                  <a href={credentialUrl} target="_blank" rel="noreferrer" aria-label={`View certificate for ${title}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-bold text-accent transition-colors hover:border-accent">
                    View Certificate <ExternalLink size={15} aria-hidden />
                  </a>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Professional development" title="Certifications & Learning">
      <div className="space-y-10">
        <LearningGrid entries={ibmCourses} title="IBM Data Analyst courses" courses />
        <LearningGrid entries={certifications} title="Additional certifications" />
      </div>
    </Section>
  );
}
