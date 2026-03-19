import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { getAllProjects } from '@/lib/projects';
import { getAllPosts } from '@/lib/blog';
import Link from 'next/link';

export default function Home() {
  const featuredProjects = getAllProjects().slice(0, 3);
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section className="relative pt-16 pb-28 md:pt-24 md:pb-40 overflow-hidden">
        {/* Organic background blobs */}
        <div className="absolute top-[-5%] right-[-5%] w-[600px] h-[600px] bg-primary/[0.04] rounded-[40%_60%_55%_45%/40%_45%_55%_60%] blur-[100px] animate-drift" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/[0.03] rounded-[55%_45%_50%_50%/45%_55%_45%_55%] blur-[80px]" />
        <div className="absolute top-[50%] right-[20%] w-[200px] h-[200px] bg-bark/[0.04] rounded-full blur-[60px] animate-pulse-soft" />

        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left — Text */}
            <div className="lg:col-span-7">
              {/* Organic pill eyebrow */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/8 border border-primary/12 rounded-full mb-10 animate-fade-up">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
                <span className="text-xs font-medium text-lichen tracking-wide">Software Engineer</span>
              </div>

              <h1 className="font-display text-5xl md:text-6xl lg:text-[4.5rem] font-semibold text-foreground leading-[1.08] mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Hi, I&apos;m
                <br />
                <span className="text-primary">Joel Brook.</span>
              </h1>

              <p className="text-lg text-muted leading-relaxed max-w-md mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                Grounded in code, growing with purpose. CS student at Northeastern building full-stack apps, systems tools, and AI-powered experiences.
              </p>

              <div className="flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Button href="/projects" size="lg">
                  View My Work
                </Button>
                <Button href="/resume" variant="outline" size="lg">
                  Resume
                </Button>
              </div>
            </div>

            {/* Right — Organic decorative element */}
            <div className="lg:col-span-5 hidden lg:flex justify-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <div className="relative w-[280px] h-[280px]">
                {/* Layered organic shapes */}
                <div className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 animate-drift" />
                <div className="absolute inset-4 rounded-[55%_45%_50%_50%/45%_55%_45%_55%] bg-gradient-to-br from-lichen/8 to-transparent border border-lichen/8 animate-drift" style={{ animationDelay: '2s' }} />
                <div className="absolute inset-10 rounded-[45%_55%_60%_40%/55%_40%_60%_45%] bg-gradient-to-br from-accent/6 to-transparent border border-accent/8 animate-drift" style={{ animationDelay: '4s' }} />
                {/* Center text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="font-display text-5xl font-bold text-primary/20">JB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organic divider */}
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="divider" />
      </div>

      {/* ══════════ FEATURED PROJECTS ══════════ */}
      <section className="relative py-24 md:py-32">
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-primary/[0.02] rounded-[50%_50%_45%_55%/55%_45%_55%_45%] blur-[80px]" />

        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-lichen/6 border border-lichen/10 rounded-full mb-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lichen-dim">Selected Work</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground leading-tight">
                Featured Projects
              </h2>
            </div>
            <Link href="/projects" className="text-sm text-muted hover:text-primary transition-colors duration-300 flex items-center gap-1.5 group">
              View all
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 stagger">
            {featuredProjects.map((project) => (
              <div key={project.id} className="group bg-card border border-border rounded-2xl p-6 transition-all duration-300 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
                {/* Decorative top bar */}
                <div className="w-8 h-[3px] bg-primary/30 rounded-full mb-5 group-hover:w-12 group-hover:bg-primary transition-all duration-500" />

                <Badge variant="primary" className="mb-3">{project.category}</Badge>

                <h3 className="font-display text-lg font-semibold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="text-xs text-muted/40 self-center">+{project.technologies.length - 4}</span>
                  )}
                </div>

                <div className="flex gap-4 pt-4 border-t border-border">
                  {project.link && (
                    <a href={project.link} className="text-xs text-primary hover:text-primary-hover transition-colors flex items-center gap-1" target="_blank" rel="noopener noreferrer">
                      View
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} className="text-xs text-muted hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organic divider */}
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="divider" />
      </div>

      {/* ══════════ RECENT WRITING ══════════ */}
      <section className="relative py-24 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent to-transparent pointer-events-none" />
        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-accent/6 border border-accent/10 rounded-full mb-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dim">Journal</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground leading-tight">
                Recent Writing
              </h2>
            </div>
            <Link href="/blog" className="text-sm text-muted hover:text-primary transition-colors duration-300 flex items-center gap-1.5 group">
              All posts
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          {recentPosts.length > 0 ? (
            <div className="space-y-0 divide-y divide-border">
              {recentPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group block py-7 first:pt-0 last:pb-0">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
                    <time dateTime={post.date} className="text-xs font-mono text-muted/50 tracking-wide shrink-0 md:w-28">
                      {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </time>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 mb-1">
                        {post.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed">{post.description}</p>
                    </div>
                    <span className="text-xs font-mono text-muted/30 shrink-0">{post.readingTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted italic font-display text-lg">Blog posts coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/[0.03] rounded-[40%_60%_55%_45%/40%_45%_55%_60%] blur-[80px]" />

        <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-accent/6 border border-accent/10 rounded-full mb-8">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-dim">Get in Touch</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
              Rooted in craft.
              <br />
              <span className="italic text-primary">Ready to grow.</span>
            </h2>

            <p className="text-muted mb-10 leading-relaxed max-w-md mx-auto">
              Always open to hearing about new projects, ideas, and opportunities. Let&apos;s build something together.
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              <Button href="mailto:brook.jl@gmail.com" size="lg" variant="secondary">
                Say Hello
              </Button>
              <Button href="/about" variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
