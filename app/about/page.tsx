import { Button } from '@/components/ui/Button';

const skills = [
  { title: 'Full-Stack Development', desc: 'Building responsive, performant web applications with React, Next.js, Flask, and more.' },
  { title: 'Cloud & Backend', desc: 'Scalable architectures with RESTful APIs, AWS, and database design.' },
  { title: 'Systems Programming', desc: 'Low-level development in C, shell implementations, and systems tools.' },
];

const facts = [
  { label: 'Location', value: 'Boston, MA' },
  { label: 'University', value: 'Northeastern' },
  { label: 'Focus', value: 'Computer Science' },
  { label: 'Graduation', value: 'May 2027' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-16 pb-8 md:pt-24 md:pb-12 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/[0.03] rounded-[40%_60%_55%_45%/50%_45%_55%_50%] blur-[80px]" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-primary/8 border border-primary/12 rounded-full mb-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lichen-dim">About</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-4">
            A bit about me.
          </h1>
          <div className="divider-accent mt-8" />
        </div>
      </section>

      {/* Bio */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6 text-muted leading-relaxed">
              <p className="text-foreground text-xl leading-relaxed font-display">
                I&apos;m Joel Brook, a Computer Science student at Northeastern University
                with a focus towards consumer software development.
              </p>

              <p>
                I have hands-on experience in full-stack development, cloud services,
                and systems programming. My technical journey spans multiple domains &mdash;
                from developing interactive mapping applications and Discord bots leveraging
                AI, to building e-commerce platforms and implementing Unix-like shells in C.
              </p>

              <p>
                I&apos;ve had the opportunity to intern at AMD as a Software Engineering Co-op
                and at Smart Reporting GmbH, where I worked on automated backup systems using AWS.
                I also co-founded Spirebluff Assets, a successful Magic: The Gathering collectibles business.
              </p>

              <p>
                When I&apos;m not coding, you&apos;ll find me competing on the Northeastern
                Fencing Team as a First Team member, where we&apos;ve won 1st place at the
                Boston University Invitational, NEIFC Men&apos;s 3 Weapon Club Team, and
                USACFC Club Nationals.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32 space-y-6">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-lichen-dim mb-5">
                    What I Do
                  </h3>
                  <div className="space-y-5">
                    {skills.map((item) => (
                      <div key={item.title}>
                        <h4 className="font-display text-base font-semibold text-foreground mb-1">{item.title}</h4>
                        <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-lichen-dim mb-5">
                    Quick Facts
                  </h3>
                  <dl className="space-y-3">
                    {facts.map((item) => (
                      <div key={item.label} className="flex justify-between items-center">
                        <dt className="text-sm text-muted">{item.label}</dt>
                        <dd className="text-sm font-medium text-foreground">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="divider mb-16" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-surface/30 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-accent/6 border border-accent/10 rounded-full mb-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dim">Contact</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6 leading-tight">
              Get in Touch
            </h2>
            <p className="text-muted mb-10 leading-relaxed">
              Always open to discussing new projects, ideas, or opportunities.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-md mx-auto">
              <a href="mailto:brook.jl@gmail.com" className="flex items-center gap-3 bg-card border border-border rounded-2xl p-4 hover:border-primary/25 transition-all duration-300 group">
                <svg className="w-5 h-5 text-muted group-hover:text-primary transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest text-muted/40">Email</p>
                  <p className="text-sm text-foreground">brook.jl@gmail.com</p>
                </div>
              </a>
              <a href="https://x.com/Souprem_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-card border border-border rounded-2xl p-4 hover:border-primary/25 transition-all duration-300 group">
                <svg className="w-5 h-5 text-muted group-hover:text-primary transition-colors flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest text-muted/40">Twitter</p>
                  <p className="text-sm text-foreground">@Souprem_</p>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              <Button href="https://github.com/Souprem" external variant="outline">GitHub</Button>
              <Button href="https://linkedin.com/in/joel-brook/" external variant="outline">LinkedIn</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
