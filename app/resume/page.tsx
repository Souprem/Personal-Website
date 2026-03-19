import { Badge } from '@/components/ui/Badge';
import { PrintButton } from '@/components/PrintButton';
import { getExperience, getEducation, getSkills } from '@/lib/resume';

export default function ResumePage() {
  const experience = getExperience();
  const education = getEducation();
  const skills = getSkills();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 pb-8 md:pt-24 md:pb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/[0.03] rounded-[40%_60%_55%_45%/50%_45%_55%_50%] blur-[80px]" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-primary/8 border border-primary/12 rounded-full mb-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lichen-dim">Resume</span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight">
                Experience &
                <br />
                <span className="italic text-primary">Education</span>
              </h1>
            </div>
            <div className="mt-4">
              <PrintButton />
            </div>
          </div>
          <div className="divider-accent mt-8" />
        </div>
      </section>

      {/* Experience */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">Experience</h2>
                <div className="w-10 h-[3px] bg-primary rounded-full" />
              </div>
            </div>

            <div className="lg:col-span-9 space-y-10">
              {experience.map((exp, i) => (
                <div key={exp.id}>
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-3 gap-1">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground leading-snug">{exp.position}</h3>
                      <p className="text-primary text-sm font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs font-mono text-muted/50 tracking-wide whitespace-nowrap">
                      {new Date(exp.startDate + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' })} &mdash;{' '}
                      {exp.endDate === 'Present' ? 'Present' : new Date(exp.endDate + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' })}
                    </span>
                  </div>

                  <ul className="space-y-2 text-muted text-sm leading-relaxed mb-4">
                    {exp.description.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-primary-dim mt-1.5 flex-shrink-0">
                          <svg className="w-1.5 h-1.5" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4"/></svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  )}

                  {i < experience.length - 1 && <div className="divider mt-10" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 lg:px-8"><div className="divider" /></div>

      {/* Education */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-lichen-dim mb-2">Education</h2>
                <div className="w-10 h-[3px] bg-lichen-dim rounded-full" />
              </div>
            </div>

            <div className="lg:col-span-9 space-y-8">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-3 gap-1">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground leading-snug">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-lichen text-sm font-medium">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-mono text-muted/50 tracking-wide whitespace-nowrap">
                      {new Date(edu.startDate + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' })} &mdash;{' '}
                      {new Date(edu.endDate + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' })}
                    </span>
                  </div>

                  {edu.achievements && edu.achievements.length > 0 && (
                    <ul className="space-y-2 text-muted text-sm leading-relaxed">
                      {edu.achievements.map((a, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="text-lichen-dim mt-1.5 flex-shrink-0">
                            <svg className="w-1.5 h-1.5" fill="currentColor" viewBox="0 0 8 8"><circle cx="4" cy="4" r="4"/></svg>
                          </span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="divider mb-16" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-dim mb-2">Skills</h2>
                <div className="w-10 h-[3px] bg-accent-dim rounded-full" />
              </div>
            </div>

            <div className="lg:col-span-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {skills.map((skillGroup) => (
                  <div key={skillGroup.category} className="bg-card border border-border rounded-2xl p-5">
                    <h3 className="font-display text-base font-semibold text-foreground mb-3">{skillGroup.category}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {skillGroup.items.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
